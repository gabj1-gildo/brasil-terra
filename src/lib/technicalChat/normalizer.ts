import { AnalyzedQuery, CanonicalMaterialEntity, CanonicalTopicTag } from './types';

const PT_STOPWORDS = new Set([
  'a',
  'ao',
  'aos',
  'aquela',
  'aquele',
  'as',
  'ate',
  'com',
  'como',
  'da',
  'das',
  'de',
  'dela',
  'dele',
  'do',
  'dos',
  'e',
  'ela',
  'ele',
  'em',
  'entre',
  'era',
  'essa',
  'esse',
  'esta',
  'este',
  'eu',
  'foi',
  'for',
  'isso',
  'isto',
  'ja',
  'la', // cuidado: "LA" maiúsculo ou "abrasao la" é tratado antes no detector de tópicos
  'mas',
  'me',
  'meu',
  'minha',
  'na',
  'nas',
  'nem',
  'no',
  'nos',
  'nossa',
  'nosso',
  'num',
  'numa',
  'o',
  'os',
  'ou',
  'para',
  'pela',
  'pelas',
  'pelo',
  'pelos',
  'pode',
  'podem',
  'por',
  'posso',
  'pra',
  'pro',
  'quais',
  'qual',
  'quando',
  'que',
  'quem',
  'quero',
  'saber',
  'sao',
  'se',
  'sem',
  'ser',
  'seu',
  'seus',
  'so',
  'sobre',
  'sua',
  'suas',
  'tambem',
  'tem',
  'ter',
  'um',
  'uma',
  'umas',
  'uns',
  'usa',
  'usado',
  'usar',
  'devo',
  'devemos',
  'fazer',
  'faz',
  'fazem',
  'colocar',
  'botar',
  'jogar',
  'melhor',
  'ideal',
  'indicado',
  'indicada',
  'serve',
  'servem',
  'bom',
  'boa',
  'utiliza',
  'utilizar',
  'vende',
  'vendem',
  'vender',
  'fornece',
  'fornecem',
  'fornecer',
  'trabalha',
  'trabalham',
  'preciso',
  'gostaria',
  'poderia',
  'voces',
  'vcs'
]);

const PROTECTED_STEM_TOKENS = new Set([
  'angeles',
  'simples',
  'pavers',
  'finos',
  'lajes',
  'bases',
  'dados',
  'laudos',
  'tracos'
]);

/**
 * Normaliza texto em PT-BR: minúsculas, sem acentos, padroniza m³ -> m3 e decimais.
 */
export function normalizePtText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/m³|m\^3|metros?\s+cubicos?/g, ' m3 ')
    .replace(/g\/cm³|g\/cm\^3/g, ' g/cm3 ')
    .replace(/t\/m³|t\/m\^3|ton\/m3/g, ' t/m3 ')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/[^\w\s./-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Stemmer leve e determinístico para português técnico.
 */
export function stemPtToken(token: string): string {
  if (token.length < 5) return token;
  if (PROTECTED_STEM_TOKENS.has(token)) {
    return token.endsWith('s') && token !== 'angeles' && token !== 'simples'
      ? token.slice(0, -1)
      : token;
  }

  if (token.endsWith('acoes')) return `${token.slice(0, -5)}acao`;
  if (token.endsWith('icoes')) return `${token.slice(0, -5)}icao`;
  if (token.endsWith('oes')) return `${token.slice(0, -3)}ao`;
  if (token.endsWith('ais') && token.length >= 6) return `${token.slice(0, -3)}al`;
  if (token.endsWith('eis') && token.length >= 6) return `${token.slice(0, -3)}el`;
  if (token.endsWith('idades')) return `${token.slice(0, -6)}idade`;
  if (token.endsWith('mentos')) return `${token.slice(0, -6)}mento`;
  if (token.endsWith('res') && token.length >= 6) return `${token.slice(0, -2)}`;
  if (token.endsWith('s') && !token.endsWith('ss')) return token.slice(0, -1);

  return token;
}

const CANONICAL_TOKEN_SYNONYMS: Record<string, string[]> = {
  pedrisco: ['brita', '0'],
  cascalho: ['bica', 'corrida', 'base'],
  rachao: ['pedra', 'mao', 'enrocamento'],
  gabiao: ['pedra', 'mao', 'contencao'],
  gabioes: ['pedra', 'mao', 'contencao'],
  enrocamento: ['pedra', 'mao', 'contencao'],
  abrazao: ['abrasao', 'los', 'angeles'],
  abrasao: ['abrasao', 'los', 'angeles', 'desgaste'],
  desgaste: ['abrasao', 'los', 'angeles'],
  cubicidade: ['indice', 'forma'],
  lamelar: ['indice', 'forma', 'lamelaridade'],
  lamelaridade: ['indice', 'forma'],
  paquimetro: ['indice', 'forma', 'nbr', '7809'],
  crivo: ['indice', 'forma', 'dnit', '424'],
  padiola: ['traco', 'concreto', 'saco', 'betoneira'],
  betoneira: ['traco', 'concreto', 'saco', 'padiola'],
  fck: ['concreto', 'traco', 'resistencia', 'mpa'],
  mpa: ['concreto', 'traco', 'resistencia'],
  slump: ['concreto', 'bombeavel', 'abatimento'],
  bombeavel: ['concreto', 'traco', 'slump'],
  cbuq: ['asfalto', 'pavimentacao', 'dnit'],
  pmf: ['asfalto', 'pavimentacao'],
  paver: ['premoldado', 'intertravado', 'po', 'pedra'],
  bloquete: ['premoldado', 'intertravado', 'paver'],
  intertravado: ['premoldado', 'paver', 'po', 'pedra'],
  pulverulento: ['limpeza', 'finos', 'nbr', '16973'],
  torrao: ['argila', 'limpeza', 'nbr', '7218'],
  arcosio: ['arenito', 'rocha', 'matriz'],
  granulometia: ['granulometria'],
  concreot: ['concreto']
};

export function tokenizeAndExpand(normalized: string): {
  tokens: string[];
  stemmedTokens: string[];
} {
  const rawTokens = normalized.split(' ').filter(Boolean);
  const filtered: string[] = [];
  const expanded = new Set<string>();

  for (const tok of rawTokens) {
    if (PT_STOPWORDS.has(tok)) continue;
    filtered.push(tok);
    const stem = stemPtToken(tok);
    expanded.add(stem);

    const syns = CANONICAL_TOKEN_SYNONYMS[tok] ?? CANONICAL_TOKEN_SYNONYMS[stem];
    if (syns) {
      for (const syn of syns) {
        expanded.add(stemPtToken(syn));
      }
    }
  }

  return {
    tokens: filtered,
    stemmedTokens: Array.from(expanded)
  };
}

/**
 * Distância de Levenshtein limitada a 1 edição para tolerar pequenos erros de digitação.
 */
export function isFuzzyTokenMatch(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length < 5 || b.length < 5) return false;
  if (Math.abs(a.length - b.length) > 1) return false;

  let i = 0;
  let j = 0;
  let edits = 0;

  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }

  if (i < a.length || j < b.length) edits++;
  return edits <= 1;
}

const MATERIAL_PATTERNS: { entity: CanonicalMaterialEntity; patterns: RegExp[] }[] = [
  {
    entity: 'po-de-pedra',
    patterns: [
      /\bpo\s+(de\s+)?(pedra|brita)\b/,
      /\bareia\s+(industrial|artificial|de\s+brita)\b/,
      /\bfinos?\s+de\s+britagem\b/,
      /\bbt-?01\b/
    ]
  },
  {
    entity: 'brita-0',
    patterns: [
      /\bbrita\s*(0|zero|fina)\b/,
      /\bpedriscos?\b/,
      /\bb0\b/,
      /\bbt-?02\b/,
      /\b9\.5\s*mm\b/
    ]
  },
  {
    entity: 'brita-1',
    patterns: [
      /\bbrita\s*(1|um|n\s*1|numero\s*1)\b/,
      /\bb1\b/,
      /\bbt-?03\b/,
      /\b19(\.5)?\s*mm\b/
    ]
  },
  {
    entity: 'bica-corrida',
    patterns: [
      /\bbica(\s+corrida)?\b/,
      /\bcascalhos?\b/,
      /\bbgs\b/,
      /\bbrita\s+graduada\b/,
      /\bmacadame\b/,
      /\bbt-?04\b/
    ]
  },
  {
    entity: 'pedra-de-mao',
    patterns: [
      /\bpedra\s+(de\s+)?mao\b/,
      /\brachao\b/,
      /\bpedra\s+(bruta|ciclopica)\b/,
      /\bgabia?o\b/,
      /\bgabioes\b/,
      /\benrocamentos?\b/,
      /\bbt-?05\b/
    ]
  },
  {
    entity: 'rocha-matriz',
    patterns: [
      /\barenitos?\b/,
      /\barcosios?\b/,
      /\bpedra\s+roxa\b/,
      /\brocha\s+(matriz|mae|origem)\b/,
      /\bgnaisse\b/,
      /\bgeologia\b/,
      /\bjazida\b/
    ]
  }
];

const TOPIC_PATTERNS: { topic: CanonicalTopicTag; patterns: RegExp[] }[] = [
  {
    topic: 'los-angeles',
    patterns: [
      /\blos\s+angeles\b/,
      /\babrasao\b/,
      /\babrazao\b/,
      /\bdesgaste\b/,
      /\b16974\b/,
      /\babrasao\s+la\b/,
      /\bensaio\s+la\b/
    ]
  },
  {
    topic: 'indice-forma',
    patterns: [
      /\bindice\s+de\s+forma\b/,
      /\bcubicidade\b/,
      /\blamelar(es|idade)?\b/,
      /\balongad[ao]s?\b/,
      /\bachatad[ao]s?\b/,
      /\bpaquimetro\b/,
      /\bcrivos?\b/,
      /\b7809\b/,
      /\b424\b/,
      /\bc\/e\b/
    ]
  },
  {
    topic: 'granulometria',
    patterns: [
      /\bgranulometr\w*\b/,
      /\bpeneir\w*\b/,
      /\bdmc\b/,
      /\bdimensao\s+maxima\b/,
      /\bmodulo\s+de\s+finura\b/,
      /\bfinura\b/,
      /\b17054\b/,
      /\btamanho\b/,
      /\bfaixa\s+granulometrica\b/
    ]
  },
  {
    topic: 'pureza-limpeza',
    patterns: [
      /\bequivalente\s+de\s+areia\b/,
      /\bpulverulent\w*\b/,
      /\btorroes\b/,
      /\btorrao\b/,
      /\bargila\b/,
      /\bimpurez\w*\b/,
      /\blimpez\w*\b/,
      /\bpurez\w*\b/,
      /\bsujeira\b/,
      /\b16973\b/,
      /\b7218\b/,
      /\b054\b/
    ]
  },
  {
    topic: 'absorcao-densidade',
    patterns: [
      /\babsorcao\b/,
      /\bmassa\s+especifica\b/,
      /\bdensidade\b/,
      /\bporosidade\b/,
      /\bchoque\b/,
      /\bimpacto\b/,
      /\btenacidade\b/,
      /\b16917\b/,
      /\b7418\b/,
      /\b8938\b/,
      /\bg\/cm3\b/
    ]
  },
  {
    topic: 'massa-conversao',
    patterns: [
      /\bquanto\s+pesa\b/,
      /\bpeso\b/,
      /\btoneladas?\b/,
      /\bton\b/,
      /\bt\/m3\b/,
      /\bconver(ter|sao|te)\b/,
      /\bmassa\s+unitaria\b/,
      /\b16972\b/,
      /\bfator(\s+de\s+conversao|\s+operacional)?\b/,
      /\bm3\s+(para|em)\b/,
      /\b(para|em)\s+m3\b/
    ]
  },
  {
    topic: 'concreto-tracos',
    patterns: [
      /\btracos?\b/,
      /\bdosage(m|ns)\b/,
      /\bcarta\s+traco\b/,
      /\bfck\b/,
      /\b\d+\s*mpa\b/,
      /\bmpa\b/,
      /\bbetoneira\b/,
      /\bpadiolas?\b/,
      /\bsacos?\s+(de\s+)?cimento\b/,
      /\b50\s*kg\b/,
      /\bbombeave(l|is)\b/,
      /\bslump\b/,
      /\babatimento\b/,
      /\babrams\b/,
      /\ba\/c\b/,
      /\bagua\/cimento\b/,
      /\bcp\s*iii\b/,
      /\bcimento\b/,
      /\bconcreto\b/,
      /\b7211\b/,
      /\b6118\b/,
      /\b12655\b/,
      /\b5739\b/,
      /\bconcreteiras?\b/
    ]
  },
  {
    topic: 'areia-correcao',
    patterns: [
      /\bareia\s+(fina|natural|lavada|rio)\b/,
      /\bsao\s+francisco\b/,
      /\bcorrigir\s+areia\b/,
      /\bcorrecao\s+(da\s+)?areia\b/,
      /\bmistura\s+(com\s+)?areia\b/,
      /\bsubstituir\s+areia\b/
    ]
  },
  {
    topic: 'pavimentacao-asfalto',
    patterns: [
      /\basfalt\w*\b/,
      /\bcbuq\b/,
      /\bpmf\b/,
      /\bpre-?misturado\b/,
      /\bcap\b/,
      /\bbetuminos\w*\b/,
      /\badesividade\b/,
      /\bdnit\s*0?31\b/,
      /\bdnit\s*153\b/
    ]
  },
  {
    topic: 'tratamento-superficial',
    patterns: [
      /\btratamentos?\s+superficia(l|is)\b/,
      /\btss\b/,
      /\btsd\b/,
      /\btst\b/,
      /\bdnit\s*14[678]\b/,
      /\bcapa\s+selante\b/
    ]
  },
  {
    topic: 'pavimentacao-base',
    patterns: [
      /\bsub-?bases?\b/,
      /\bbases?\s+(viaria|rodoviaria|granular|de\s+pavimento|compactada)\b/,
      /\bpavimentac\w*\b/,
      /\bestradas?\b/,
      /\brodovias?\b/,
      /\bpatios?\b/,
      /\bacessos?\b/,
      /\bterraplenagem\b/,
      /\bcompactac\w*\b/,
      /\bcbr\b/,
      /\bproctor\b/,
      /\bdnit\s*141\b/,
      /\bpavimento\s+rigido\b/
    ]
  },
  {
    topic: 'premoldados-pavers',
    patterns: [
      /\bpavers?\b/,
      /\bintertravad\w*\b/,
      /\bbloquetes?\b/,
      /\bblocos?\b/,
      /\bpre-?moldad\w*\b/,
      /\bpre-?fabricad\w*\b/,
      /\bartefatos?\b/,
      /\bmeio-?fios?\b/,
      /\bsarjetas?\b/,
      /\bcalcadas?\b/
    ]
  },
  {
    topic: 'drenagem-contencao',
    patterns: [
      /\bdrenage(m|ns)\b/,
      /\bdrenos?\b/,
      /\btrincheiras?\b/,
      /\bmuros?\s+de\s+arrimo\b/,
      /\bcontenc(ao|oes)\b/,
      /\btaludes?\b/,
      /\bciclopic\w*\b/,
      /\bbueiros?\b/,
      /\bdissipador\w*\b/
    ]
  },
  {
    topic: 'ferrovia-lastro',
    patterns: [
      /\bferrovi\w*\b/,
      /\blastro\s+ferroviario\b/,
      /\blastro\s+padrao\b/,
      /\bvia\s+permanente\b/,
      /\btrilhos?\b/,
      /\bfca\b/,
      /\b5564\b/
    ]
  },
  {
    topic: 'estudos-laudos',
    patterns: [
      /\blaudos?\b/,
      /\bestudos?\b/,
      /\bensaios?\b/,
      /\brelatorios?\b/,
      /\bqualytec\b/,
      /\bsotec\b/,
      /\bsolocap\b/,
      /\bifnmg\b/,
      /\bufv\b/,
      /\buniversidade\b/,
      /\b0597\b/,
      /\bhwn\b/,
      /\bnormas?\b/,
      /\babnt\b/,
      /\bdnit\b/
    ]
  },
  {
    topic: 'comercial-logistica',
    patterns: [
      /\bprecos?\b/,
      /\bvalor(es)?\b/,
      /\bcusto\b/,
      /\bquanto\s+custa\b/,
      /\bcotac(ao|oes)\b/,
      /\borcamentos?\b/,
      /\bcomprar\b/,
      /\bfrete\b/,
      /\bentrega\w*\b/,
      /\bcaminh(ao|oes)\b/,
      /\bcarreta\b/,
      /\bbasculante\b/,
      /\bretirada\b/,
      /\btelefone\b/,
      /\bwhatsapp\b/,
      /\bendereco\b/,
      /\blocalizac\w*\b/,
      /\bonde\s+fica\b/,
      /\bpirapora\b/,
      /\bburitizeiro\b/,
      /\bvarzea\s+da\s+palma\b/,
      /\blassance\b/,
      /\bnorte\s+de\s+minas\b/,
      /\b496\b/
    ]
  }
];

export function analyzeQuery(rawQuery: string): AnalyzedQuery {
  const normalized = normalizePtText(rawQuery);
  const { tokens, stemmedTokens } = tokenizeAndExpand(normalized);

  const materials: CanonicalMaterialEntity[] = [];
  for (const item of MATERIAL_PATTERNS) {
    if (item.patterns.some((rx) => rx.test(normalized))) {
      materials.push(item.entity);
    }
  }

  const topics: CanonicalTopicTag[] = [];
  for (const item of TOPIC_PATTERNS) {
    if (item.patterns.some((rx) => rx.test(normalized))) {
      topics.push(item.topic);
    }
  }

  const isCommercialPriceOrFreight =
    /\b(precos?|tabela\s+de\s+precos?|quanto\s+(custa|fica|sai|ta|esta|cobram)|qual\s+o\s+valor|valor\s+(d[oa]|no|na|a\s+vista|em\s+dinheiro|para|p\/|por|considerando|retirando|entregue|no\s+local|na\s+pedreira)|valores|custo\s+d[eo]|cotac(ao|oes)|orcamentos?|frete|taxa\s+de\s+entrega|desconto|a\s+vista|em\s+dinheiro|formas?\s+de\s+pagamento|meios?\s+de\s+pagamento|aceita\w*\s+(pix|cartao|cartoes|dinheiro|boleto)|boleto|pix|cartao|cartoes|credito|debito|parcela\w*|prazo\s+de\s+(pagamento|entrega))\b/.test(
      normalized
    );

  const concreteMaterials = materials.filter((m) => m !== 'rocha-matriz');
  const hasComparisonCue =
    /\b(diferenca|diferencas|comparar|comparativo|comparacao|versus|vs|melhor\s+entre|qual\s+escolher)\b/.test(
      normalized
    ) ||
    (concreteMaterials.length >= 2 && /\b(ou|entre|x)\b/.test(normalized));

  const isComparison = hasComparisonCue && concreteMaterials.length >= 2;

  const isGreetingOrHelp =
    tokens.length <= 3 &&
    /^(oi|ola|bom\s+dia|boa\s+tarde|boa\s+noite|ajuda|menu|comecar|inicio|tudobem|tudo\s+bem)$/.test(
      normalized
    );

  return {
    raw: rawQuery,
    normalized,
    tokens,
    stemmedTokens,
    materials,
    topics,
    isCommercialPriceOrFreight,
    isComparison,
    isGreetingOrHelp
  };
}
