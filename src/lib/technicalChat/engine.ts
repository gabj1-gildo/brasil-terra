import { COMPANY, MATERIALS, buildWhatsAppUrl, formatPtNumber } from '@/data/materials';
import { MaterialFactorSlug, formatFactorLabel } from '@/data/envFactors';
import { MaterialPriceTier, hasAnyPriceTier } from '@/data/serverPrices';
import {
  tryResolveAreaThicknessCalculation,
  tryResolveConcreteCalculation,
  tryResolveMaterialComparison,
  tryResolveWeightVolumeConversion
} from './calculators';
import { KNOWLEDGE_CARDS, QUICK_CATEGORY_PROMPTS } from './knowledgeBase';
import {
  analyzeQuery,
  isFuzzyTokenMatch,
  normalizePtText,
  stemPtToken,
  tokenizeAndExpand
} from './normalizer';
import { AnalyzedQuery, CanonicalMaterialEntity, ChatResponsePayload, KnowledgeCard } from './types';

interface IndexedCard {
  card: KnowledgeCard;
  titleFreq: Map<string, number>;
  variantFreq: Map<string, number>;
  keywordFreq: Map<string, number>;
  bodyFreq: Map<string, number>;
  allUniqueTokens: string[];
  totalLen: number;
}

interface SearchIndex {
  cards: IndexedCard[];
  idf: Map<string, number>;
  avgLen: number;
}

function countStems(texts: string[]): { freq: Map<string, number>; len: number } {
  const freq = new Map<string, number>();
  let len = 0;

  for (const text of texts) {
    const norm = normalizePtText(text);
    const { tokens } = tokenizeAndExpand(norm);
    for (const rawTok of tokens) {
      const stem = stemPtToken(rawTok);
      freq.set(stem, (freq.get(stem) ?? 0) + 1);
      len++;
    }
  }

  return { freq, len };
}

let cachedIndex: SearchIndex | null = null;

function getSearchIndex(): SearchIndex {
  if (cachedIndex) return cachedIndex;

  const docFreq = new Map<string, number>();
  let sumLen = 0;

  const cards: IndexedCard[] = KNOWLEDGE_CARDS.map((card) => {
    const titleStats = countStems([card.title]);
    const variantStats = countStems(card.questionVariants);
    const keywordStats = countStems(card.keywords);
    const tableStrings = card.table
      ? [card.table.caption ?? '', ...card.table.headers, ...card.table.rows.flat()]
      : [];
    const bodyStats = countStems([
      ...card.answerParagraphs,
      card.technicalNote ?? '',
      ...tableStrings
    ]);

    const unique = new Set<string>([
      ...titleStats.freq.keys(),
      ...variantStats.freq.keys(),
      ...keywordStats.freq.keys(),
      ...bodyStats.freq.keys()
    ]);

    for (const tok of unique) {
      docFreq.set(tok, (docFreq.get(tok) ?? 0) + 1);
    }

    const totalLen =
      titleStats.len * 2 + variantStats.len * 1.5 + keywordStats.len * 1.5 + bodyStats.len;
    sumLen += totalLen;

    return {
      card,
      titleFreq: titleStats.freq,
      variantFreq: variantStats.freq,
      keywordFreq: keywordStats.freq,
      bodyFreq: bodyStats.freq,
      allUniqueTokens: Array.from(unique),
      totalLen
    };
  });

  const nDocs = cards.length;
  const idf = new Map<string, number>();
  for (const [tok, df] of docFreq.entries()) {
    const val = Math.log(1 + (nDocs - df + 0.5) / (df + 0.5));
    idf.set(tok, val);
  }

  cachedIndex = {
    cards,
    idf,
    avgLen: sumLen / Math.max(1, nDocs)
  };
  return cachedIndex;
}

function getFieldTf(map: Map<string, number>, token: string, allTokens: string[]): { tf: number; fuzzy: boolean } {
  const exact = map.get(token);
  if (exact) return { tf: exact, fuzzy: false };

  if (token.length >= 5) {
    for (const candidate of allTokens) {
      if (map.has(candidate) && isFuzzyTokenMatch(token, candidate)) {
        return { tf: (map.get(candidate) ?? 0) * 0.72, fuzzy: true };
      }
    }
  }
  return { tf: 0, fuzzy: false };
}

function scoreCard(indexed: IndexedCard, query: AnalyzedQuery, index: SearchIndex): number {
  const { card } = indexed;

  // Match exato de pergunta sugerida -> pontuação máxima imediata
  const qNorm = query.normalized;
  for (const variant of card.questionVariants) {
    if (normalizePtText(variant) === qNorm) {
      return 1000;
    }
  }

  const k1 = 1.35;
  const b = 0.65;
  const normLenFactor = 1 - b + b * (indexed.totalLen / index.avgLen);

  let bm25 = 0;

  for (const qStem of query.stemmedTokens) {
    const titleMatch = getFieldTf(indexed.titleFreq, qStem, indexed.allUniqueTokens);
    const variantMatch = getFieldTf(indexed.variantFreq, qStem, indexed.allUniqueTokens);
    const keywordMatch = getFieldTf(indexed.keywordFreq, qStem, indexed.allUniqueTokens);
    const bodyMatch = getFieldTf(indexed.bodyFreq, qStem, indexed.allUniqueTokens);

    const weightedTf =
      titleMatch.tf * 3.6 +
      variantMatch.tf * 2.8 +
      keywordMatch.tf * 2.6 +
      bodyMatch.tf * 1.0;

    if (weightedTf <= 0) continue;

    const termIdf = index.idf.get(qStem) ?? 1.15;
    const tfComponent = (weightedTf * (k1 + 1)) / (weightedTf + k1 * normLenFactor);
    bm25 += termIdf * tfComponent;
  }

  let boost = 0;

  // Alinhamento de Entidades de Material
  if (query.materials.length > 0) {
    const matchedMats = query.materials.filter((m) => card.materials.includes(m));
    if (matchedMats.length > 0) {
      // Cards dedicados a 1 ou 2 materiais recebem foco maior do que cards genéricos de 5 materiais
      const specificityFactor = card.materials.length <= 2 ? 1.35 : 0.8;
      boost += matchedMats.length * 7.5 * specificityFactor;
    } else if (card.materials.length > 0) {
      bm25 *= 0.35;
    }
  }

  // Alinhamento de Tópicos Técnicos
  if (query.topics.length > 0) {
    const matchedTopics = query.topics.filter((t) => card.topics.includes(t));
    if (matchedTopics.length > 0) {
      boost += matchedTopics.length * 7.0;
      if (query.materials.some((m) => card.materials.includes(m))) {
        boost += 5.5;
      }
    }
  }

  // Penaliza matches onde apenas a palavra genérica "brita" ou "pedra" bateu,
  // mas os demais substantivos específicos da pergunta do usuário não existem no card!
  const nonGenericQueryStems = query.stemmedTokens.filter(
    (t) => t !== 'brita' && t !== 'pedra' && t !== 'material' && t !== 'agregado' && t !== 'obra'
  );
  if (nonGenericQueryStems.length > 0) {
    let matchedSpecificCount = 0;
    for (const sTok of nonGenericQueryStems) {
      const hasExactOrFuzzy =
        indexed.allUniqueTokens.includes(sTok) ||
        (sTok.length >= 5 && indexed.allUniqueTokens.some((cand) => isFuzzyTokenMatch(sTok, cand)));
      if (hasExactOrFuzzy) matchedSpecificCount++;
    }
    if (matchedSpecificCount === 0) {
      return 0;
    }
  }

  return bm25 + boost;
}

export function buildWelcomeResponse(materialSlug?: CanonicalMaterialEntity): ChatResponsePayload {
  if (materialSlug && materialSlug !== 'rocha-matriz') {
    const mat = MATERIALS.find((m) => m.slug === materialSlug);
    if (mat) {
      return {
        id: `welcome-${mat.slug}`,
        title: '',
        answerParagraphs: [
          `Olá! Vamos tirar suas dúvidas sobre **${mat.name}**${mat.factor !== null ? ` (cada **1 m³** pesa cerca de **${formatPtNumber(mat.factor)} toneladas**)` : ''}.`,
          `Pode perguntar em que parte da obra usar, pedir para calcular a quantidade para o tamanho do seu espaço ou consultar dados dos laudos:`
        ],
        followUpQuestions: [
          `Para que serve ${mat.name === 'Pó de Pedra' ? 'o Pó de Pedra' : `a ${mat.name}`} na prática?`,
          mat.factor !== null
            ? `Quanto pesa 10 m³ de ${mat.name}?`
            : `Onde usar a ${mat.name} em muros e contenções?`,
          mat.slug === 'brita-0' || mat.slug === 'brita-1'
            ? 'Qual a diferença entre Brita 0 e Brita 1?'
            : mat.slug === 'bica-corrida'
            ? 'Qual material jogar na estrada para não atolar?'
            : 'Qual pedra usar para forrar o quintal ou garagem?'
        ],
        confidence: 'high'
      };
    }
  }

  return {
    id: 'welcome-general',
    title: '',
    answerParagraphs: [
      `Olá! Sou o consultor virtual da **${COMPANY.name}**. Me conte o que você vai fazer (como **forrar o quintal, calçada, contrapiso, bater laje ou arrumar estrada**) que eu te explico de forma simples qual pedra usar e ajudo a calcular a quantidade.`,
      `Se precisar de dados técnicos de engenharia e laudos, também tenho todos aqui. Como posso te ajudar?`
    ],
    followUpQuestions: [
      'Qual pedra usar para forrar o quintal ou garagem?',
      'Qual brita devo usar para fazer o contrapiso?',
      'Qual material jogar na estrada para não atolar?',
      'Qual a diferença entre Brita 0 e Brita 1?'
    ],
    confidence: 'high'
  };
}

export function buildCommercialQuoteResponse(
  query: AnalyzedQuery,
  contextMaterialSlug?: CanonicalMaterialEntity,
  allConfiguredPrices?: Record<MaterialFactorSlug, MaterialPriceTier>
): ChatResponsePayload {
  const asksAboutCascalho = /\bcascalh\w*\b/.test(query.normalized);
  const explicitSlug = query.materials.find(
    (m): m is Exclude<CanonicalMaterialEntity, 'rocha-matriz'> => m !== 'rocha-matriz'
  );

  if (asksAboutCascalho && !explicitSlug) {
    return {
      id: 'commercial-no-cascalho-only-brita',
      title: '',
      answerParagraphs: [
        `Não trabalhamos com cascalho — **trabalhamos apenas com brita pura**, produzida a partir da britagem de rocha sã (**Arenito Arcósio**) em nossa pedreira, 100% livre de terra e barro.`,
        `Fornecemos **Pó de Pedra**, **Brita 0 (Pedrisco)**, **Brita 1**, **Bica Corrida** (brita graduada pura para bases, pátios e estradas) e **Pedra de Mão**. Deseja conferir os valores por m³ das nossas britas?`
      ],
      followUpQuestions: [
        'Ver preços de todos os materiais da pedreira',
        'Para que serve a Bica Corrida na prática?',
        'Qual a diferença entre Brita 0 e Brita 1?'
      ],
      actions: [
        {
          label: 'Ver Catálogo de Britas',
          href: '/materiais',
          variant: 'outline'
        },
        {
          label: 'Falar no WhatsApp Comercial',
          href: buildWhatsAppUrl(),
          variant: 'whatsapp',
          external: true
        }
      ],
      confidence: 'high'
    };
  }

  // Se o usuário pediu "tabela de preços / preços dos materiais" no plural, mostra a tabela geral
  const asksAllPrices =
    !explicitSlug &&
    /\b(tabela|todos|materiais|produtos|britas|valores\s+dos|precos\s+dos)\b/.test(
      query.normalized
    );

  const matSlug = asksAllPrices
    ? undefined
    : explicitSlug ?? (contextMaterialSlug !== 'rocha-matriz' ? contextMaterialSlug : undefined);
  const mat = matSlug ? MATERIALS.find((m) => m.slug === matSlug) : undefined;

  const m3Match = query.normalized.match(/\b(\d+(?:\.\d+)?)\s*m3\b/);
  const qtyM3 = m3Match ? Number(m3Match[1]) : null;
  const isDelivery = /\b(entreg\w*|frete|levar|obra\s+em|buritizeiro|varzea|lassance)\b/.test(
    query.normalized
  );
  const isPickup = /\b(retir\w*|buscar|no\s+local|na\s+pedreira)\b/.test(query.normalized);

  const waText = [
    'Olá! Vim pelo Chat do site da Brasil Terra e gostaria de atendimento comercial:',
    mat ? `• Material: ${mat.name}` : '',
    qtyM3 ? `• Volume estimado: ${formatPtNumber(qtyM3)} m³` : '',
    isPickup ? '• Modalidade: Retirada na pedreira' : isDelivery ? '• Modalidade: Com entrega (frete)' : '',
    `• Mensagem: "${query.raw.trim()}"`
  ]
    .filter(Boolean)
    .join('\n');

  const anyGlobalPriceConfigured = allConfiguredPrices
    ? Object.values(allConfiguredPrices).some((t) => hasAnyPriceTier(t))
    : false;

  // CASO 1: Material específico com preço(s) configurado(s) na .env
  const tier = mat && allConfiguredPrices ? allConfiguredPrices[mat.slug] : undefined;
  if (mat && hasAnyPriceTier(tier) && tier) {
    const hasAvista = tier.avista !== null && tier.avista > 0;
    const hasCartao = tier.cartao !== null && tier.cartao > 0;

    const avistaStr = hasAvista ? `R$ ${formatPtNumber(tier.avista!)}/m³` : 'Sob consulta';
    const cartaoStr = hasCartao ? `R$ ${formatPtNumber(tier.cartao!)}/m³` : 'Sob consulta';

    const lines: string[] = [];
    if (hasAvista && hasCartao && tier.cartao! > tier.avista!) {
      const pct = Math.max(1, Math.round(((tier.cartao! - tier.avista!) / tier.cartao!) * 100));
      lines.push(
        `Para **retirada na nossa pedreira** (${COMPANY.addressShort}), o valor de **${mat.name}** está com **${pct}% de desconto à vista**:\n• De ~~R$ ${formatPtNumber(tier.cartao!)}~~ por **R$ ${formatPtNumber(tier.avista!)} por m³ à vista** (Dinheiro ou Pix)${qtyM3 ? ` — total p/ ${formatPtNumber(qtyM3)} m³: de ~~R$ ${formatPtNumber(tier.cartao! * qtyM3)}~~ por **R$ ${formatPtNumber(tier.avista! * qtyM3)} à vista**` : ''}\n• *Valor a prazo (no cartão): R$ ${formatPtNumber(tier.cartao!)} por m³*`
      );
    } else if (hasAvista && hasCartao) {
      lines.push(
        `Para **retirada na nossa pedreira** (${COMPANY.addressShort}), os valores de **${mat.name}** são:\n• **À vista (Dinheiro ou Pix):** **R$ ${formatPtNumber(tier.avista!)} por m³**${qtyM3 ? ` *(total p/ ${formatPtNumber(qtyM3)} m³: **R$ ${formatPtNumber(tier.avista! * qtyM3)}**)*` : ''}\n• **No Cartão:** **R$ ${formatPtNumber(tier.cartao!)} por m³**${qtyM3 ? ` *(total p/ ${formatPtNumber(qtyM3)} m³: **R$ ${formatPtNumber(tier.cartao! * qtyM3)}**)*` : ''}`
      );
    } else if (hasAvista) {
      lines.push(
        `Para **retirada na nossa pedreira** (${COMPANY.addressShort}), o valor de **${mat.name}** **à vista (Dinheiro ou Pix)** é de **R$ ${formatPtNumber(tier.avista!)} por m³**${qtyM3 ? ` *(para **${formatPtNumber(qtyM3)} m³**, total de **R$ ${formatPtNumber(tier.avista! * qtyM3)}** à vista)*` : ''}. Para pagamento **no cartão**, consulte a condição atual direto com nosso comercial.`
      );
    } else if (hasCartao) {
      lines.push(
        `Para **retirada na nossa pedreira** (${COMPANY.addressShort}), o valor de **${mat.name}** **no cartão** é de **R$ ${formatPtNumber(tier.cartao!)} por m³**${qtyM3 ? ` *(total p/ ${formatPtNumber(qtyM3)} m³: **R$ ${formatPtNumber(tier.cartao! * qtyM3)}**)*` : ''}. Consulte também nossa condição especial à vista (Dinheiro ou Pix) no WhatsApp.`
      );
    }

    lines.push(
      isDelivery
        ? `Esses valores são base para o material na pedreira — para incluir o **frete de entrega até a sua obra**, chame nossa equipe no botão abaixo informando o endereço e a quantidade:`
        : `Caso precise de **entrega na obra (frete)** ou condições para grandes volumes, fale direto com nosso comercial no WhatsApp:`
    );

    return {
      id: `commercial-configured-price-${mat.slug}`,
      title: '',
      answerParagraphs: lines,
      highlights: [
        { label: 'À Vista (Pix / Dinheiro)', value: avistaStr },
        { label: 'No Cartão', value: cartaoStr },
        ...(qtyM3 && hasAvista
          ? [
              {
                label: `Total ${formatPtNumber(qtyM3)} m³ (À Vista)`,
                value: `R$ ${formatPtNumber(tier.avista! * qtyM3)}`
              }
            ]
          : []),
        ...(qtyM3 && hasCartao
          ? [
              {
                label: `Total ${formatPtNumber(qtyM3)} m³ (Cartão)`,
                value: `R$ ${formatPtNumber(tier.cartao! * qtyM3)}`
              }
            ]
          : [])
      ],
      followUpQuestions: [
        `Quanto pesa ${qtyM3 ? formatPtNumber(qtyM3) : '10'} m³ de ${mat.name}?`,
        'Ver preços de todos os materiais da pedreira',
        `Para que serve ${mat.name === 'Pó de Pedra' ? 'o Pó de Pedra' : `a ${mat.name}`} na prática?`
      ],
      actions: [
        {
          label: isDelivery
            ? `Cotar frete + ${mat.name} no WhatsApp`
            : `Fazer pedido de ${mat.name} no WhatsApp`,
          href: buildWhatsAppUrl(waText),
          variant: 'whatsapp',
          external: true
        },
        {
          label: 'Formulário de Cotação',
          href: `/contato?material=${mat.slug}#cotacao`,
          variant: 'outline'
        }
      ],
      confidence: 'high'
    };
  }

  // CASO 2: Pergunta geral de preços / formas de pagamento (sem material único) e há preços configurados na .env
  if (!mat && anyGlobalPriceConfigured && allConfiguredPrices) {
    return {
      id: 'commercial-price-table-all',
      title: '',
      answerParagraphs: [
        `Confira abaixo os nossos valores por **metro cúbico (m³)** para **retirada na pedreira** (${COMPANY.addressShort}), nas modalidades **à vista (Dinheiro ou Pix)** e **cartão**:`,
        `Para calcular **entrega com frete na sua obra** ou condições para grandes volumes, clique no botão verde abaixo e fale direto com nosso comercial no WhatsApp.`
      ],
      table: {
        caption: 'Valores para retirada na pedreira (por 1 m³)',
        headers: ['Material', 'À Vista (Dinheiro / Pix)', 'No Cartão'],
        rows: MATERIALS.map((m) => {
          const t = allConfiguredPrices[m.slug];
          return [
            m.name,
            t?.avista ? `R$ ${formatPtNumber(t.avista)}` : 'Sob consulta',
            t?.cartao ? `R$ ${formatPtNumber(t.cartao)}` : 'Sob consulta'
          ];
        })
      },
      followUpQuestions: [
        'Quanto pesa 1 m³ de cada material?',
        'Qual pedra usar para forrar o quintal ou garagem?',
        'Vocês entregam em Pirapora e região?'
      ],
      actions: [
        {
          label: 'Falar com Comercial / Cotar Frete no WhatsApp',
          href: buildWhatsAppUrl(waText),
          variant: 'whatsapp',
          external: true
        },
        {
          label: 'Montar Orçamento Online',
          href: '/contato#cotacao',
          variant: 'outline'
        }
      ],
      confidence: 'high'
    };
  }

  // CASO 3: Nenhum preço configurado na .env (100% sob consulta comercial)
  return {
    id: `commercial-quote-${mat?.slug ?? 'general'}`,
    title: '',
    answerParagraphs: [
      mat
        ? `Na **${COMPANY.name}**, os preços por **m³** de **${mat.name}** (à vista no Pix/Dinheiro ou no cartão) são informados **sob cotação comercial direta**, variando conforme o **volume do pedido** e a modalidade (${isPickup ? '**retirada direto na nossa pedreira** na BR 496, Km 4,5 em Pirapora/MG' : 'retirada na pedreira ou entrega na obra'}).`
        : `Na **${COMPANY.name}**, todos os materiais são vendidos em **metros cúbicos (m³)** **sob cotação comercial direta** (com opções de pagamento à vista no Pix/Dinheiro ou cartão), conforme o volume solicitado e se será para **retirada na nossa pedreira (BR 496, Km 4,5 — Pirapora/MG)** ou **entrega na região**.`,
      mat && mat.factor
        ? `Como referência para o seu transporte, cada **1 m³ de ${mat.name}** pesa cerca de **${formatPtNumber(mat.factor)} toneladas**${qtyM3 ? ` (**${formatPtNumber(qtyM3)} m³ ≈ ${formatPtNumber(qtyM3 * mat.factor)} t**)` : ''}. Clique no botão verde abaixo para receber o valor atualizado pelo WhatsApp:`
        : `Clique no botão verde abaixo para enviar sua solicitação já preenchida direto para o nosso atendimento comercial no WhatsApp:`
    ],
    highlights: mat
      ? [
          { label: 'Material', value: mat.name },
          { label: 'Modalidade', value: isPickup ? 'Retirada na Pedreira' : 'Retirada ou Entrega' },
          { label: 'Peso de Referência', value: formatFactorLabel(mat.factor) }
        ]
      : undefined,
    followUpQuestions: [
      mat
        ? `Quanto pesa 10 m³ de ${mat.name}?`
        : 'Quais materiais a Brasil Terra produz e fornece?',
      'Como calcular a quantidade de m³ para minha obra?',
      'Onde fica a pedreira e quais cidades vocês atendem?'
    ],
    actions: [
      {
        label: mat ? `Consultar valor de ${mat.name} no WhatsApp` : 'Consultar valor no WhatsApp',
        href: buildWhatsAppUrl(waText),
        variant: 'whatsapp',
        external: true
      },
      {
        label: 'Montar Orçamento Online',
        href: mat ? `/contato?material=${mat.slug}#cotacao` : '/contato#cotacao',
        variant: 'outline'
      }
    ],
    confidence: 'high'
  };
}

function buildFallbackResponse(query: AnalyzedQuery, nearest: KnowledgeCard[]): ChatResponsePayload {
  const suggestions =
    nearest.length > 0
      ? nearest.slice(0, 3).map((c) => c.questionVariants[0] ?? c.title)
      : [
          'Ver quadro-resumo de todas as propriedades de laudo',
          'Quais são os traços de concreto de 15 a 30 MPa?',
          'Qual material escolher para cada tipo de obra?'
        ];

  return {
    id: 'fallback-safe',
    title: '',
    answerParagraphs: [
      `Sobre esse assunto específico eu não tenho uma resposta pronta nos **4 estudos e guias da pedreira** (eu consigo te ajudar com escolha de pedras para cada parte da obra, cálculo de quantidades em m³ e toneladas, receitas de concreto e dados de laudo).`,
      `Você pode clicar em uma das dúvidas abaixo ou mandar sua pergunta direto para o nosso atendimento no WhatsApp:`
    ],
    followUpQuestions: suggestions,
    actions: [
      {
        label: 'Enviar esta dúvida no WhatsApp',
        href: buildWhatsAppUrl(
          `Olá! Vim pelo Assistente Técnico do site da Brasil Terra e gostaria de tirar uma dúvida:\n\n"${query.raw.trim()}"`
        ),
        variant: 'whatsapp',
        external: true
      },
      { label: 'Ver Catálogo de Materiais', href: '/materiais', variant: 'outline' }
    ],
    confidence: 'fallback'
  };
}

export function answerTechnicalQuestion(rawInput: string): ChatResponsePayload {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return buildWelcomeResponse();
  }

  const query = analyzeQuery(trimmed);

  if (query.isGreetingOrHelp) {
    return buildWelcomeResponse();
  }

  // 1. Calculadoras determinísticas exatas (Área×Espessura, Comparador, Concreto/Traços e Conversor m³ ↔ t)
  const areaRes = tryResolveAreaThicknessCalculation(query);
  if (areaRes) return areaRes;

  const comparisonRes = tryResolveMaterialComparison(query);
  if (comparisonRes) return comparisonRes;

  const concreteRes = tryResolveConcreteCalculation(query);
  if (concreteRes) return concreteRes;

  const conversionRes = tryResolveWeightVolumeConversion(query);
  if (conversionRes) return conversionRes;

  // 2. Perguntas estritamente comerciais de preço, valor do m³ ou frete
  if (query.isCommercialPriceOrFreight) {
    return buildCommercialQuoteResponse(query);
  }

  // 3. Busca híbrida BM25 + Alinhamento de Entidades sobre a base dos 4 estudos
  const index = getSearchIndex();
  const scored = index.cards
    .map((indexed) => ({
      card: indexed.card,
      score: scoreCard(indexed, query, index)
    }))
    .sort((a, b) => b.score - a.score);

  const best = scored[0];
  const minThreshold =
    query.materials.length === 0 && query.topics.length === 0 ? 3.8 : 3.0;
  if (!best || best.score < minThreshold) {
    const nearest = scored.filter((s) => s.score > 1.0).map((s) => s.card);
    return buildFallbackResponse(query, nearest);
  }

  const winner = best.card;
  return {
    id: winner.id,
    title: winner.title,
    answerParagraphs: winner.answerParagraphs,
    highlights: winner.highlights,
    table: winner.table,
    technicalNote: winner.technicalNote,
    sources: winner.sources,
    followUpQuestions: winner.followUpQuestions,
    actions: winner.actions,
    confidence: best.score >= 8.0 ? 'high' : 'medium'
  };
}

export { QUICK_CATEGORY_PROMPTS };
