import { MATERIAL_FACTORS, formatFactorLabel } from '@/data/envFactors';
import { COMPANY, MATERIALS, buildWhatsAppUrl, formatPtNumber } from '@/data/materials';
import { PRACTICAL_JOBSITE_CARDS } from './practicalCards';
import { KnowledgeCard } from './types';

const fPo = formatFactorLabel(MATERIAL_FACTORS['po-de-pedra']);
const fB0 = formatFactorLabel(MATERIAL_FACTORS['brita-0']);
const fB1 = formatFactorLabel(MATERIAL_FACTORS['brita-1']);
const fBC = formatFactorLabel(MATERIAL_FACTORS['bica-corrida']);
const fPM = formatFactorLabel(MATERIAL_FACTORS['pedra-de-mao']);

export const QUICK_CATEGORY_PROMPTS: {
  id: string;
  label: string;
  questions: string[];
}[] = [
  {
    id: 'concreto',
    label: 'Concreto & Traços',
    questions: [
      'Quais são os traços de concreto de 15 a 30 MPa?',
      'Qual o traço de concreto 25 MPa por m³ e na betoneira?',
      'As britas atendem à ABNT NBR 7211 para concreto bombeável?',
      'Como o Pó de Pedra corrige a areia fina do Rio São Francisco?'
    ]
  },
  {
    id: 'propriedades',
    label: 'Ensaios & Normas',
    questions: [
      'Ver quadro-resumo de todas as propriedades de laudo',
      'Qual a Abrasão Los Angeles da Brita 0 e da Brita 1?',
      'Qual o Índice de Forma (cubicidade) das britas?',
      'Qual o Equivalente de Areia e limpeza dos agregados?'
    ]
  },
  {
    id: 'pavimentacao',
    label: 'Pavimentação & Obras',
    questions: [
      'Os agregados servem para asfalto CBUQ e PMF?',
      'Qual material usar para base de estrada e pátio de caminhões?',
      'Qual agregado usar para blocos, pavers e pré-moldados?',
      'Qual material indicar para gabiões, muros de arrimo e drenagem?'
    ]
  },
  {
    id: 'conversao',
    label: 'Peso (m³ ↔ ton)',
    questions: [
      'Quanto pesa 1 m³ de cada material da Brasil Terra?',
      'Quanto pesa 15 m³ de Brita 1?',
      'Converter 25 toneladas de Bica Corrida em m³',
      'Qual a diferença entre Brita 0 e Brita 1?'
    ]
  },
  {
    id: 'estudos',
    label: 'Os 4 Estudos',
    questions: [
      'Quais são os 4 estudos e laudos técnicos da Brasil Terra?',
      'Que tipo de rocha é extraída na pedreira Brasil Terra?',
      'O que mostra o estudo de concreto da Sotec Minas (2026)?',
      'O que mostra o estudo universitário IFNMG / UFV sobre o Arenito Arcósio?'
    ]
  }
];

export const KNOWLEDGE_CARDS: KnowledgeCard[] = [
  ...PRACTICAL_JOBSITE_CARDS,
  // =========================================================================
  // 1. PORTFÓLIO GERAL & QUADRO-RESUMO UNIFICADO
  // =========================================================================
  {
    id: 'portfolio-geral',
    category: 'materiais',
    title: 'Portfólio de Agregados Minerais — Brasil Terra Mineração',
    materials: ['po-de-pedra', 'brita-0', 'brita-1', 'bica-corrida', 'pedra-de-mao', 'rocha-matriz'],
    topics: ['comercial-logistica', 'granulometria'],
    keywords: [
      'materiais',
      'produtos',
      'portfolio',
      'catalogo',
      'quais britas',
      'tipos de pedra',
      'agregados disponiveis',
      'linha de producao'
    ],
    questionVariants: [
      'Quais materiais a Brasil Terra produz e fornece?',
      'Qual o catálogo de britas e agregados disponíveis?',
      'Quais produtos vocês vendem na pedreira?'
    ],
    answerParagraphs: [
      `A **${COMPANY.name}** realiza extração própria de **${COMPANY.rockType}** em Pirapora/MG (${COMPANY.addressShort}) e beneficia 5 agregados principais comercializados em **metros cúbicos (m³)**, com parâmetros físicos respaldados por 4 estudos laboratoriais:`,
      `Da fração mais fina à mais graúda: **Pó de Pedra**, **Brita 0 (Pedrisco)**, **Brita 1**, **Bica Corrida (Cascalho Graduado)** e **Pedra de Mão**.`
    ],
    table: {
      caption: 'Linha principal de agregados Brasil Terra Mineração',
      headers: ['Material', 'Classificação / Indicador-Chave', 'Fator Operacional'],
      rows: [
        ['Pó de Pedra', 'Agregado miúdo britado · Equiv. Areia 91,2%', fPo],
        ['Brita 0 (Pedrisco)', 'DMC 12,5 mm · IF 0,83 (DNIT) / 1,9 (ABNT)', fB0],
        ['Brita 1', 'DMC 19,5 mm · IF 0,78 (DNIT) / 2,2 (ABNT)', fB1],
        ['Bica Corrida', 'Graduado misto (Britas + Finos) p/ compactação', fBC],
        ['Pedra de Mão', 'Rocha graúda · 2,680 g/cm³ · Absorção 0,67%', fPM]
      ]
    },
    followUpQuestions: [
      'Ver quadro-resumo de todas as propriedades de laudo',
      'Qual a diferença entre Brita 0 e Brita 1?',
      'Qual material escolher para cada tipo de obra?'
    ],
    actions: [
      { label: 'Ver Catálogo de Materiais', href: '/materiais', variant: 'primary' },
      { label: 'Solicitar Cotação', href: '/contato#cotacao', variant: 'outline' }
    ]
  },

  {
    id: 'quadro-resumo-propriedades',
    category: 'propriedades',
    title: 'Quadro-Resumo Unificado de Propriedades Laboratoriais',
    materials: ['po-de-pedra', 'brita-0', 'brita-1', 'pedra-de-mao', 'rocha-matriz'],
    topics: [
      'granulometria',
      'los-angeles',
      'indice-forma',
      'pureza-limpeza',
      'absorcao-densidade',
      'estudos-laudos'
    ],
    keywords: [
      'quadro resumo',
      'todas as propriedades',
      'tabela completa',
      'resumo dos ensaios',
      'parametros fisicos',
      'ficha tecnica geral',
      'indicadores laboratoriais'
    ],
    questionVariants: [
      'Ver quadro-resumo de todas as propriedades de laudo',
      'Quais são todos os resultados dos ensaios laboratoriais?',
      'Mostre a tabela técnica completa dos materiais'
    ],
    answerParagraphs: [
      `A integração dos **4 estudos técnicos** do acervo da Brasil Terra caracteriza de ponta a ponta a rocha matriz (**Arenito Arcósio**) e os agregados britados segundo normas **ABNT**, **DNIT** e **DNER**:`
    ],
    table: {
      caption: 'Síntese consolidada dos ensaios físicos, mecânicos e geométricos',
      headers: ['Propriedade', 'Norma', 'Brita 0', 'Brita 1', 'Pó de Pedra / Rocha'],
      rows: [
        ['Massa Específica', 'NBR 16917 / 7418', '2,678 g/cm³', '2,704 g/cm³', 'Rocha: 2,680 g/cm³'],
        ['Fator Operacional (Site)', 'Expedição BT', fB0, fB1, `Pó: ${fPo} · Bica: ${fBC}`],
        ['Massa Unitária Seca (Lab)', 'NBR 16972:2021', '1,377 t/m³', '1,347 t/m³', 'Ensaio seco em estufa'],
        ['Absorção de Água', 'NBR 16917 / 7418', '1,79%', '1,69%', 'Rocha bruta: 0,67%'],
        ['Dimensão Máx. (DMC)', 'NBR 17054:2022', '12,5 mm', '19,5 mm (19 nom.)', 'Pó: fino < 4,8 mm'],
        ['Módulo de Finura (MF)', 'NBR 17054:2022', '6,1 (24) / 5,47 (26)', '7,0 (24) / 6,92 (26)', '—'],
        ['Índice Forma (Paquímetro)', 'NBR 7809 (≤ 3,0)', '1,9 (0,5% > 5)', '2,2 (1,0% > 5)', 'Concreto ABNT'],
        ['Índice Forma (Crivos)', 'DNIT ME 424 (≥ 0,50)', '0,83', '0,78', 'Pavimentação DNIT'],
        ['Abrasão Los Angeles', 'NBR 16974:2021', '38,4% (Grad. C)', '36,6% (Grad. B)', 'Estudo 2016: 15%'],
        ['Resistência ao Choque', 'NBR 8938', '—', '—', 'Rocha: 4,2% de perda'],
        ['Material Pulverulento', 'NBR 16973 (≤ 1,0%)', '0,39%', '0,31%', 'Altíssima limpeza'],
        ['Torrões de Argila', 'NBR 7218 (≤ 1,0%)', '0,08%', '0,03%', 'Isento de argila plástica'],
        ['Equivalente de Areia', 'DNER-ME 054/97', '—', '—', 'Pó de Pedra: 91,2%']
      ]
    },
    sources: [
      {
        study: 'Qualytec (Abr/2024) · Sotec Minas STM 0597/26 (Fev/2026) · Solocap · IFNMG/UFV (2016)',
        norm: 'ABNT NBR 7211:2022 · DNIT'
      }
    ],
    followUpQuestions: [
      'Quais são os traços de concreto de 15 a 30 MPa?',
      'Quais são os 4 estudos e laudos técnicos da Brasil Terra?',
      'Os agregados servem para asfalto CBUQ e PMF?'
    ]
  },

  // =========================================================================
  // 2. FICHAS COMPLETAS POR MATERIAL + ROCHA MATRIZ
  // =========================================================================
  {
    id: 'ficha-po-de-pedra',
    category: 'materiais',
    title: 'Pó de Pedra — Especificações e Aplicações',
    materials: ['po-de-pedra'],
    topics: ['pureza-limpeza', 'premoldados-pavers', 'areia-correcao', 'pavimentacao-asfalto'],
    keywords: [
      'po de pedra',
      'po de brita',
      'areia industrial',
      'areia artificial',
      'fino de britagem',
      'ficha po de pedra'
    ],
    questionVariants: [
      'Para que serve o Pó de Pedra na prática?',
      'Para que serve o Pó de Pedra?',
      'Quais as especificações de laudo de Pó de Pedra?',
      'Ver ficha completa de ensaios de Pó de Pedra'
    ],
    answerParagraphs: [
      `**Em resumo simples:** o **Pó de Pedra** é o nosso material mais fininho (parece uma areia grossa feita de pedra moída), **super limpo e sem barro**. Ele é ótimo para fazer a "cama" onde se assentam bloquetes/pavers na calçada, fabricar blocos de cimento, fazer contrapiso seco ("farofa") ou misturar um pouco (20% a 30%) na areia do Rio São Francisco para o concreto ficar mais forte.`,
      `**Dados de laudo (para engenharia):** possui **Equivalente de Areia de 91,2%** (*DNER-ME 054/97*, Qualytec Engenharia, Abr/2024) — pureza mineral muito acima do mínimo exigido pelo DNIT (**≥ 55%**) e superior à própria areia natural lavada da região (**73,9%**).`
    ],
    highlights: [
      { label: 'Equivalente de Areia', value: '91,2% (DNER-ME 054)' },
      { label: 'Fator Operacional', value: fPo },
      { label: 'Comercialização', value: 'Metro cúbico (m³)' }
    ],
    sources: [{ study: 'Qualytec Engenharia (Abr/2024)', norm: 'DNER-ME 054/97' }],
    followUpQuestions: [
      'Como o Pó de Pedra corrige a areia fina do Rio São Francisco?',
      'Quanto pesa 20 m³ de Pó de Pedra?',
      'Qual agregado usar para blocos, pavers e pré-moldados?'
    ],
    actions: [
      { label: 'Página do Pó de Pedra', href: '/materiais/po-de-pedra', variant: 'outline' },
      {
        label: 'Cotar Pó de Pedra no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[0].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'ficha-brita-0',
    category: 'materiais',
    title: 'Brita 0 / Pedrisco — Especificações e Aplicações',
    materials: ['brita-0'],
    topics: ['granulometria', 'indice-forma', 'los-angeles', 'concreto-tracos', 'premoldados-pavers'],
    keywords: [
      'brita 0',
      'brita zero',
      'pedrisco',
      'brita fina',
      'ficha brita 0',
      'especificacao brita 0'
    ],
    questionVariants: [
      'Para que serve a Brita 0 na prática?',
      'Para que mais serve a Brita 0?',
      'Quais as especificações de laudo de Brita 0?',
      'Ver ficha completa de ensaios de Brita 0',
      'Para que serve o pedrisco (Brita 0)?'
    ],
    answerParagraphs: [
      `**Em resumo simples:** a **Brita 0 (Pedrisco)** é a nossa pedrinha pequena (até ~1,2 cm), bem limpa e sem barro. Por ser miúda, é a melhor opção para **contrapisos e calçadas** (fácil de alisar na régua), **canaletas, vergas e lugares estreitos cheios de ferro**, **laje pré-moldada com capa fina**, **forrar jardins** e **concreto bombeado** (junto com a Brita 1).`,
      `**Dados de laudo (para engenharia):** **DMC 12,5 mm**, alta cubicidade (**0,83 DNIT** e **1,9 no paquímetro ABNT**) e baixíssimo teor de pó aderido (**0,39%** pulverulento e apenas **0,08%** de torrões de argila).`
    ],
    highlights: [
      { label: 'DMC / Mód. Finura', value: '12,5 mm · MF 6,1 / 5,47' },
      { label: 'Índice de Forma', value: '0,83 (DNIT) · 1,9 (ABNT)' },
      { label: 'Los Angeles / Fator', value: `38,4% · ${fB0}` }
    ],
    table: {
      caption: 'Parâmetros consolidados da Brita 0 (Qualytec 2024 & Sotec STM 0597/26)',
      headers: ['Ensaio', 'Resultado', 'Referência Normativa'],
      rows: [
        ['DMC / Módulo de Finura', '12,5 mm / MF 6,1 (2024) e 5,47 (2026)', 'ABNT NBR 17054:2022'],
        ['Índice de Forma (Paquímetro)', '1,9 (apenas 0,5% c/ C/E > 5)', 'NBR 7809:2019 (Limite ≤ 3,0)'],
        ['Índice de Forma (Crivos)', '0,83', 'DNIT ME 424/2020 (Mín. ≥ 0,50)'],
        ['Abrasão Los Angeles', '38,4% (Graduação C)', 'NBR 16974:2021 (Concreto < 50%)'],
        ['Massa Específica / Absorção', '2,678 g/cm³ / 1,79%', 'ABNT NBR 16917:2021'],
        ['Pulverulento / Torrões Argila', '0,39% / 0,08%', 'NBR 16973 / NBR 7218 (≤ 1,0%)'],
        ['Fator Operacional (Conversão)', fB0, 'Expedição Brasil Terra']
      ]
    },
    sources: [
      { study: 'Qualytec (Abr/2024) · Sotec Minas STM 0597/26 (Fev/2026)', norm: 'ABNT NBR 7211:2022' }
    ],
    followUpQuestions: [
      'Qual a diferença entre Brita 0 e Brita 1?',
      'Qual o traço de concreto 25 MPa por m³ e na betoneira?',
      'Quanto pesa 15 m³ de Brita 0?'
    ],
    actions: [
      { label: 'Página da Brita 0', href: '/materiais/brita-0', variant: 'outline' },
      {
        label: 'Cotar Brita 0 no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[1].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'ficha-brita-1',
    category: 'materiais',
    title: 'Brita 1 — Especificações e Aplicações',
    materials: ['brita-1'],
    topics: ['granulometria', 'indice-forma', 'los-angeles', 'concreto-tracos', 'drenagem-contencao'],
    keywords: [
      'brita 1',
      'brita um',
      'ficha brita 1',
      'especificacao brita 1',
      'agregado graudo concreto'
    ],
    questionVariants: [
      'Para que serve a Brita 1 na prática?',
      'Quais as especificações de laudo de Brita 1?',
      'Ver ficha completa de ensaios de Brita 1',
      'Para que serve a Brita 1 da Brasil Terra?'
    ],
    answerParagraphs: [
      `**Em resumo simples:** a **Brita 1** é a pedra de tamanho médio (~2 cm), a mais usada em toda construção para fazer o **concreto estrutural de colunas, vigas, sapatas, alicerces e lajes**. Como ela vem super limpa e quase sem pó grudado, também é perfeita para **drenos de água** (atrás de muros e no quintal) e para **forrar áreas externas** onde a chuva precisa infiltrar rápido sem levantar poeira.`,
      `**Dados de laudo (para engenharia):** **DMC 19,5 mm (19 mm nominal)**, Módulo de Finura **7,0 / 6,92**, massa específica **2,704 g/cm³**, formato cúbico (**0,78 DNIT** e **2,2 paquímetro ABNT**), limpeza (**0,31%** pulverulento e **0,03%** torrões) e desgaste Los Angeles de **36,6%**, homologada em concretos acima de **35 MPa**.`
    ],
    highlights: [
      { label: 'DMC / Mód. Finura', value: '19,5 mm · MF 7,0 / 6,92' },
      { label: 'Índice de Forma', value: '0,78 (DNIT) · 2,2 (ABNT)' },
      { label: 'Los Angeles / Fator', value: `36,6% · ${fB1}` }
    ],
    table: {
      caption: 'Parâmetros consolidados da Brita 1 (Qualytec 2024 & Sotec STM 0597/26)',
      headers: ['Ensaio', 'Resultado', 'Referência Normativa'],
      rows: [
        ['DMC / Módulo de Finura', '19,5 mm (19 nom.) / MF 7,0 e 6,92', 'ABNT NBR 17054:2022'],
        ['Índice de Forma (Paquímetro)', '2,2 (apenas 1,0% c/ C/E > 5)', 'NBR 7809:2019 (Limite ≤ 3,0)'],
        ['Índice de Forma (Crivos)', '0,78', 'DNIT ME 424/2020 (Mín. ≥ 0,50)'],
        ['Abrasão Los Angeles', '36,6% (Graduação B)', 'NBR 16974:2021 (Concreto < 50%)'],
        ['Massa Específica / Absorção', '2,704 g/cm³ / 1,69%', 'ABNT NBR 16917:2021'],
        ['Pulverulento / Torrões Argila', '0,31% / 0,03%', 'NBR 16973 / NBR 7218 (≤ 1,0%)'],
        ['Fator Operacional (Conversão)', fB1, 'Expedição Brasil Terra']
      ]
    },
    sources: [
      { study: 'Qualytec (Abr/2024) · Sotec Minas STM 0597/26 (Fev/2026)', norm: 'ABNT NBR 7211:2022' }
    ],
    followUpQuestions: [
      'Qual o traço de concreto 25 MPa por m³ e na betoneira?',
      'Qual o traço para concreto fck 30 MPa?',
      'Quanto pesa 20 m³ de Brita 1?'
    ],
    actions: [
      { label: 'Página da Brita 1', href: '/materiais/brita-1', variant: 'outline' },
      {
        label: 'Cotar Brita 1 no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[2].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'ficha-bica-corrida',
    category: 'materiais',
    title: 'Bica Corrida / Cascalho Britado Graduado',
    materials: ['bica-corrida'],
    topics: ['pavimentacao-base'],
    keywords: [
      'bica corrida',
      'cascalho',
      'bgs',
      'base graduada',
      'cascalhamento',
      'ficha bica corrida'
    ],
    questionVariants: [
      'Para que serve a Bica Corrida na prática?',
      'Quais as especificações de laudo de Bica Corrida?',
      'Ver ficha completa de ensaios de Bica Corrida',
      'Para que serve a Bica Corrida (cascalho para estrada e pátio)?'
    ],
    answerParagraphs: [
      `**Em resumo simples:** a **Bica Corrida** é o nosso cascalho de pedra britada que já vem **misturado na medida certa** (pedras médias + pedrisco + pó de pedra). Quando espalhada no chão e socada/compactada, o pó fecha todos os buracos entre as pedras e forma um **chão duro, firme e nivelado** — ideal para **estradas de fazenda/sítio, pátios de caminhões, estacionamentos de carros e bases de piso**, sem virar lama na chuva porque não tem barro.`,
      `**Dados técnicos (para engenharia):** rocha britada com desgaste **Los Angeles de 36,6%–38,4%** (atende com folga ao limite **≤ 55%** da norma **DNIT 141/2022-ES** para base granular) e finos não plásticos com **Equivalente de Areia de 91,2%**.`
    ],
    highlights: [
      { label: 'Composição', value: 'Britas Graduadas + Finos' },
      { label: 'Fator Operacional', value: fBC },
      { label: 'Uso Principal', value: 'Bases, Pátios e Estradas' }
    ],
    technicalNote:
      'Para obras rodoviárias normatizadas, recomenda-se realizar em pista o controle tecnológico de compactação na umidade ótima (ensaios de Proctor e ISC/CBR conforme especificação do projeto viário).',
    sources: [
      {
        study: 'Especificação Operacional BT · Indicadores minerais Qualytec (2024)',
        norm: 'Ref. DNIT 141/2022-ES'
      }
    ],
    followUpQuestions: [
      'Quanto pesa 30 m³ de Bica Corrida?',
      'Qual a diferença entre Bica Corrida e Pó de Pedra?',
      'Onde fica a pedreira e quais cidades vocês atendem?'
    ],
    actions: [
      { label: 'Página da Bica Corrida', href: '/materiais/bica-corrida', variant: 'outline' },
      {
        label: 'Cotar Bica Corrida no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[3].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'ficha-pedra-de-mao',
    category: 'materiais',
    title: 'Pedra de Mão / Rachão — Especificações e Aplicações',
    materials: ['pedra-de-mao', 'rocha-matriz'],
    topics: ['absorcao-densidade', 'drenagem-contencao'],
    keywords: [
      'pedra de mao',
      'rachao',
      'pedra bruta',
      'gabiao',
      'enrocamento',
      'concreto ciclopico'
    ],
    questionVariants: [
      'Para que serve a Pedra de Mão na prática?',
      'Para que serve a Pedra de Mão?',
      'Para que mais serve a Pedra de Mão?',
      'Onde usar a Pedra de Mão em muros e contenções?',
      'Qual pedra usar para muro de gabião e segurar barranco?',
      'Quais as especificações de laudo de Pedra de Mão?',
      'Ver ficha completa de ensaios de Pedra de Mão',
      'Onde utilizar a Pedra de Mão em gabiões e drenagem?'
    ],
    answerParagraphs: [
      `**Em resumo simples:** a **Pedra de Mão** são pedras grandes e pesadas de rocha pura, que quase não chupam água e aguentam pancada e correnteza. Ela é usada para encher **gaiolas de arame (muros de gabião)**, fazer **muros de contenção/arrimo para segurar barrancos**, proteger margens de córregos, fazer saídas de água de chuva e economizar cimento em **alicerces grossos sem ferragem** (jogando até 30% de pedra de mão no meio do concreto).`,
      `**Dados de laudo (Solocap):** massa específica aparente de **2,680 g/cm³**, absorção de água de apenas **0,67%** e resistência ao choque com apenas **4,2% de perda** (*ABNT NBR 7418 / NBR 8938*).`
    ],
    highlights: [
      { label: 'Massa Específica', value: '2,680 g/cm³' },
      { label: 'Absorção de Água', value: '0,67% (< 1,0%)' },
      { label: 'Resistência ao Choque', value: '4,2% de perda' }
    ],
    technicalNote:
      'Para obras com gabião metálico ou drenos profundos, recomenda-se alinhar no pedido a faixa dimensional dos blocos conforme a abertura da malha hexagonal ou projeto geotécnico.',
    sources: [
      { study: 'Solocap Geotecnologia Rodoviária (Pedreira Brasil Terra)', norm: 'ABNT NBR 7418 · NBR 8938' }
    ],
    followUpQuestions: [
      'Qual material indicar para gabiões, muros de arrimo e drenagem?',
      'Que tipo de rocha é extraída na pedreira Brasil Terra?'
    ],
    actions: [
      { label: 'Página da Pedra de Mão', href: '/materiais/pedra-de-mao', variant: 'outline' },
      {
        label: 'Consultar Disponibilidade no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[4].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'ficha-rocha-matriz-arenito-arcosio',
    category: 'estudos',
    title: 'Rocha Matriz — Arenito Arcósio (Pedra Roxa de Pirapora/MG)',
    materials: ['rocha-matriz', 'pedra-de-mao', 'brita-1', 'brita-0'],
    topics: ['absorcao-densidade', 'los-angeles', 'estudos-laudos'],
    keywords: [
      'arenito arcosio',
      'pedra roxa',
      'tipo de rocha',
      'qual a pedra',
      'geologia',
      'mineralogia',
      'rocha matriz',
      'gnaisse',
      'jazida'
    ],
    questionVariants: [
      'Que tipo de rocha é extraída na pedreira Brasil Terra?',
      'O que é o Arenito Arcósio (Pedra Roxa) e ele é bom para obras?',
      'A pedra de Pirapora é resistente comparada ao gnaisse ou granito?'
    ],
    answerParagraphs: [
      `A jazida própria da Brasil Terra Mineração em Pirapora/MG (Rodovia BR 496, Km 4,5) extrai **Arenito Arcósio** — rocha sedimentar silicosa compacta e bem cementada, conhecida regionalmente na engenharia como **Pedra Roxa**.`,
      `Nos **4 estudos técnicos**, a rocha demonstrou **massa específica elevada e consistente entre 2,678 e 2,704 g/cm³** (equivalente à faixa de granitos e gnaisses), **absorção na rocha bruta de apenas 0,67%**, **perda ao choque de 4,2%** e excelente resposta ao circuito de rebritagem cônica (gerando grãos cúbicos com **IF 0,78–0,83 DNIT** e concretos com resistência acima de **35 MPa**). No estudo acadêmico do **IFNMG / UFV (2016)**, a amostra da jazida apresentou Abrasão Los Angeles de **15%** contra **32%** do Gnaisse de referência.`
    ],
    highlights: [
      { label: 'Litologia', value: 'Arenito Arcósio (Pedra Roxa)' },
      { label: 'Massa Específica', value: '2,678 a 2,704 g/cm³' },
      { label: 'Desempenho Concreto', value: 'Até 35,4–38,8 MPa (28d)' }
    ],
    sources: [
      {
        study: 'IFNMG / UFV (SIC 2016) · Solocap · Qualytec (2024) · Sotec STM 0597/26 (2026)',
        norm: 'ABNT NBR 7211'
      }
    ],
    followUpQuestions: [
      'O que mostra o estudo universitário IFNMG / UFV sobre o Arenito Arcósio?',
      'Qual a Abrasão Los Angeles da Brita 0 e da Brita 1?',
      'Quais são os traços de concreto de 15 a 30 MPa?'
    ]
  },

  // =========================================================================
  // 3. PROPRIEDADES LABORATORIAIS ESPECÍFICAS & NORMAS
  // =========================================================================
  {
    id: 'prop-abrasao-los-angeles',
    category: 'propriedades',
    title: 'Abrasão "Los Angeles" (Resistência ao Desgaste) — Brita 1 e Brita 0',
    materials: ['brita-0', 'brita-1', 'rocha-matriz'],
    topics: ['los-angeles', 'concreto-tracos', 'pavimentacao-asfalto', 'pavimentacao-base'],
    keywords: [
      'abrasao',
      'los angeles',
      'desgaste',
      'nbr 16974',
      'dureza',
      '36.6',
      '38.4',
      'limite los angeles'
    ],
    questionVariants: [
      'Qual a Abrasão Los Angeles da Brita 0 e da Brita 1?',
      'Qual o desgaste Los Angeles da brita e quais normas ela atende?',
      'A abrasão Los Angeles atende concreto e pavimentação DNIT?'
    ],
    answerParagraphs: [
      `Pelo laudo vigente da **Qualytec Engenharia (Abril/2024)**, ensaiado segundo a **ABNT NBR 16974:2021**, a Abrasão Los Angeles é de **36,6% para a Brita 1** (Graduação B) e **38,4% para a Brita 0** (Graduação C). *(Como registro histórico de bancada, o estudo acadêmico IFNMG/UFV de 2016 mediu 15% em amostra pontual, mas para especificação técnica atual adotam-se sempre os valores de 2024).*`,
      `Esses resultados atendem com folga aos limites da **ABNT NBR 7211 para concreto estrutural (< 50%)**, de **bases granulares DNIT 141/2022-ES (≤ 55%)** e de **concreto asfáltico CBUQ DNIT 031/2006-ES (padrão ≤ 50% e faixa ≤ 40%)**.`
    ],
    highlights: [
      { label: 'Brita 1 (Grad. B)', value: '36,6% (NBR 16974)' },
      { label: 'Brita 0 (Grad. C)', value: '38,4% (NBR 16974)' },
      { label: 'Limite NBR 7211', value: '< 50% (Aprovado)' }
    ],
    table: {
      caption: 'Enquadramento da Abrasão Los Angeles (36,6% e 38,4%) frente às normas técnicas',
      headers: ['Aplicação / Norma', 'Limite Normativo Usual', 'Enquadramento'],
      rows: [
        ['Concreto Estrutural (ABNT NBR 7211)', '< 50%', 'Atende integralmente com folga'],
        ['Base / Sub-base Granular (DNIT 141-ES)', '≤ 55%', 'Atende integralmente com folga'],
        ['Concreto Asfáltico CBUQ (DNIT 031-ES)', '≤ 50% (ou ≤ 40% projeto)', 'Atende aos limites padrão'],
        ['Editais especiais TS / Ferrovia c/ teto estrito', 'Quando fixado ≤ 30%', 'Conferir exigência específica do edital']
      ]
    },
    sources: [
      { study: 'Qualytec Engenharia (Abr/2024) · IFNMG/UFV (2016)', norm: 'ABNT NBR 16974:2021' }
    ],
    followUpQuestions: [
      'Qual o Índice de Forma (cubicidade) das britas?',
      'Os agregados servem para asfalto CBUQ e PMF?',
      'As britas atendem à ABNT NBR 7211 para concreto bombeável?'
    ]
  },

  {
    id: 'prop-indice-forma-cubicidade',
    category: 'propriedades',
    title: 'Índice de Forma, Cubicidade e Baixa Lamelaridade (DNIT & ABNT)',
    materials: ['brita-0', 'brita-1'],
    topics: ['indice-forma', 'concreto-tracos', 'pavimentacao-asfalto'],
    keywords: [
      'indice de forma',
      'cubicidade',
      'lamelar',
      'lamelaridade',
      'paquimetro',
      'crivos',
      'nbr 7809',
      'dnit me 424',
      'alongada',
      'achatada'
    ],
    questionVariants: [
      'Qual o Índice de Forma (cubicidade) das britas?',
      'A brita da Brasil Terra é cúbica ou lamelar?',
      'Qual o resultado do ensaio de paquímetro NBR 7809 e crivos DNIT?'
    ],
    answerParagraphs: [
      `A alta cubicidade das britas atuais da Brasil Terra (produzidas em circuito com rebritagem cônica) é **duplamente comprovada** por dois laboratórios independentes e pelas duas metodologias normativas brasileiras (rodoviária e construção civil):`,
      `• **Método Rodoviário por Crivos Redutores (DNIT ME 424/2020 — Qualytec 2024):** onde a escala vai até 1,00 (quanto mais próximo de 1,00, mais cúbico; mínimo usual **≥ 0,50**), a **Brita 0 obteve 0,83** e a **Brita 1 obteve 0,78**.\n• **Método do Paquímetro para Concreto (ABNT NBR 7809:2019 — Sotec 2026, 200 grãos por brita):** onde mede-se a razão Comprimento/Espessura (**C/E**, limite **≤ 3,0** na NBR 7211), a **Brita 0 obteve 1,9** (apenas **0,5%** de grãos com C/E > 5) e a **Brita 1 obteve 2,2** (apenas **1,0%** com C/E > 5).`
    ],
    highlights: [
      { label: 'DNIT ME 424 (≥ 0,50)', value: 'B0: 0,83 · B1: 0,78' },
      { label: 'ABNT NBR 7809 (≤ 3,0)', value: 'B0: 1,9 · B1: 2,2' },
      { label: 'Grãos Alongados (C/E > 5)', value: '≤ 1,0% (Excelente)' }
    ],
    sources: [
      {
        study: 'Qualytec (Abr/2024) & Sotec Minas STM 0597/26 (Fev/2026)',
        norm: 'DNIT ME 424/2020 · ABNT NBR 7809:2019'
      }
    ],
    followUpQuestions: [
      'As britas atendem à ABNT NBR 7211 para concreto bombeável?',
      'Os agregados servem para asfalto CBUQ e PMF?'
    ]
  },

  {
    id: 'prop-granulometria-dmc-mf',
    category: 'propriedades',
    title: 'Granulometria, DMC e Módulo de Finura — Brita 0 e Brita 1',
    materials: ['brita-0', 'brita-1'],
    topics: ['granulometria'],
    keywords: [
      'granulometria',
      'curva granulometrica',
      'peneiras',
      'peneiramento',
      'dmc',
      'dimensao maxima caracteristica',
      'modulo de finura',
      'nbr 17054'
    ],
    questionVariants: [
      'Qual a granulometria, DMC e Módulo de Finura da Brita 0 e Brita 1?',
      'Quais as porcentagens retidas nas peneiras da Brita 0 e Brita 1?'
    ],
    answerParagraphs: [
      `No ensaio de composição granulométrica por peneiramento (**ABNT NBR 17054:2022**), a **Brita 1** apresenta **DMC de 19,5 mm (19 mm nominal)** com notável estabilidade entre lotes (**MF = 7,0** em 2024 e **MF = 6,92** em 2026, com 94,6% a 96,9% retido acima de 9,5 mm).`,
      `A **Brita 0 (Pedrisco)** apresenta **DMC normativa de 12,5 mm**, com **MF = 6,1** no lote padrão rodoviário/civil (Qualytec 2024) e graduação mais fina (**MF = 5,47**) no lote amostrado para concreto bombeável em 2026, sempre isenta de excesso de pó (< 0,075 mm = **0,39%**).`
    ],
    table: {
      caption: 'Distribuição granulométrica de referência — % Retida Acumulada (Qualytec Abr/2024 · NBR 17054)',
      headers: ['Abertura da Peneira', 'Brita 0 (% Ret. Acum.)', 'Brita 1 (% Ret. Acum.)'],
      rows: [
        ['19,5 mm (3/4")', '0%', '0%'],
        ['12,5 mm (1/2")', '0%', '71% (71,3% ind.)'],
        ['9,5 mm (3/8")', '25% (25,3% ind.)', '97% (25,6% ind.)'],
        ['6,3 mm (1/4")', '60% (35,0% ind.)', '99% (2,3% ind.)'],
        ['4,8 mm (Nº 4)', '86% (25,2% ind.)', '100% (0,6% ind.)'],
        ['2,4 mm (Nº 8)', '99% (14,0% ind.)', '100%'],
        ['1,2 mm a Fundo', '100%', '100%'],
        ['DMC / Módulo de Finura', '12,5 mm / MF 6,1', '19,5 mm / MF 7,0']
      ]
    },
    sources: [
      { study: 'Qualytec (Abr/2024) · Sotec STM 0597/26 (Fev/2026)', norm: 'ABNT NBR 17054:2022' }
    ],
    followUpQuestions: [
      'Qual a diferença entre Brita 0 e Brita 1?',
      'Qual o Índice de Forma (cubicidade) das britas?'
    ]
  },

  {
    id: 'prop-pureza-equivalente-areia-pulverulento-torroes',
    category: 'propriedades',
    title: 'Pureza Mineral: Equivalente de Areia, Pulverulento e Torrões de Argila',
    materials: ['po-de-pedra', 'brita-0', 'brita-1'],
    topics: ['pureza-limpeza', 'concreto-tracos', 'premoldados-pavers'],
    keywords: [
      'equivalente de areia',
      'material pulverulento',
      'torroes de argila',
      'friaveis',
      'limpeza',
      'pureza',
      'po aderido',
      'sujeira',
      'barro',
      '91.2',
      'nbr 16973',
      'nbr 7218'
    ],
    questionVariants: [
      'Qual o Equivalente de Areia e limpeza dos agregados?',
      'As britas têm pó aderido, barro ou torrões de argila?',
      'Qual o teor de material pulverulento da Brita 0 e da Brita 1?'
    ],
    answerParagraphs: [
      `Um dos maiores diferenciais técnicos do Arenito Arcósio da Brasil Terra é a **ausência quase total de contaminação argilosa e de finos plásticos**:`,
      `• **Pó de Pedra:** Equivalente de Areia de **91,2%** (*DNER-ME 054/97*, Qualytec 2024), atestando fração fina mineral pura.\n• **Brita 0 e Brita 1 (Sotec STM 0597/26):** Material pulverulento passante na peneira Nº 200 (< 75 µm) de apenas **0,39% (Brita 0)** e **0,31% (Brita 1)** (limite NBR 7211: **≤ 1,0%**), e teor de argila em torrões/friáveis de apenas **0,08% (Brita 0)** e **0,03% (Brita 1)** (atendendo com enorme folga até ao limite mais rigoroso de **≤ 1,0%** para concreto aparente).`
    ],
    highlights: [
      { label: 'Equiv. Areia (Pó)', value: '91,2% (Mín. DNIT 55%)' },
      { label: 'Pulverulento (B0 / B1)', value: '0,39% / 0,31% (≤ 1,0%)' },
      { label: 'Torrões Argila (B0 / B1)', value: '0,08% / 0,03% (≤ 1,0%)' }
    ],
    sources: [
      {
        study: 'Qualytec (Abr/2024) & Sotec Minas STM 0597/26 (Fev/2026)',
        norm: 'DNER-ME 054/97 · NBR 16973:2021 · NBR 7218:2010'
      }
    ],
    followUpQuestions: [
      'Como o Pó de Pedra corrige a areia fina do Rio São Francisco?',
      'As britas atendem à ABNT NBR 7211 para concreto bombeável?'
    ]
  },

  {
    id: 'prop-massa-especifica-absorcao',
    category: 'propriedades',
    title: 'Massa Específica Real/Aparente e Absorção de Água',
    materials: ['brita-0', 'brita-1', 'pedra-de-mao', 'rocha-matriz'],
    topics: ['absorcao-densidade'],
    keywords: [
      'massa especifica',
      'densidade real',
      'absorcao de agua',
      'porosidade',
      '2.678',
      '2.704',
      '2.680',
      'nbr 16917',
      'nbr 7418'
    ],
    questionVariants: [
      'Qual a massa específica (densidade) e a absorção de água das britas e da rocha?',
      'Qual a densidade em g/cm³ para cálculo de traço de concreto?'
    ],
    answerParagraphs: [
      `A massa específica dos sólidos do Arenito Arcósio manteve-se extremamente consistente nos diferentes estudos laboratoriais: **2,680 g/cm³** na rocha matriz (*Solocap*), **2,678 g/cm³** na **Brita 0** e **2,704 g/cm³** na **Brita 1** (*Sotec Minas STM 0597/26, ABNT NBR 16917:2021*).`,
      `Quanto à **absorção de água**, para **dosagem de concreto** utilizam-se os valores das britas comerciais pelo método saturado superfície seca (**1,79% na Brita 0** e **1,69% na Brita 1**); já nos blocos maciços de **Pedra de Mão / enrocamento**, a absorção é de apenas **0,67%** (*ABNT NBR 7418*).`
    ],
    highlights: [
      { label: 'Brita 0 (NBR 16917)', value: '2,678 g/cm³ · Abs. 1,79%' },
      { label: 'Brita 1 (NBR 16917)', value: '2,704 g/cm³ · Abs. 1,69%' },
      { label: 'Pedra de Mão (Rocha)', value: '2,680 g/cm³ · Abs. 0,67%' }
    ],
    sources: [
      { study: 'Sotec Minas STM 0597/26 (2026) · Solocap', norm: 'ABNT NBR 16917:2021 · NBR 7418' }
    ],
    followUpQuestions: [
      'Qual a diferença entre o fator operacional e a massa unitária seca NBR 16972?',
      'Quais são os traços de concreto de 15 a 30 MPa?'
    ]
  },

  {
    id: 'prop-fator-operacional-vs-massa-unitaria',
    category: 'propriedades',
    title: 'Peso por m³: Fatores Operacionais vs. Massa Unitária Seca (NBR 16972)',
    materials: ['po-de-pedra', 'brita-0', 'brita-1', 'bica-corrida', 'pedra-de-mao'],
    topics: ['massa-conversao'],
    keywords: [
      'fator operacional',
      'massa unitaria solta',
      'nbr 16972',
      'estufa',
      '1.377',
      '1.347',
      'peso por m3',
      'tabela de fatores',
      'quanto pesa 1 m3'
    ],
    questionVariants: [
      'Quanto pesa 1 m³ de cada material da Brasil Terra?',
      'Ver tabela de peso por m³ de todos os materiais',
      'Qual a diferença entre o fator operacional e a massa unitária seca NBR 16972?',
      'Qual a massa unitária solta seca ensaiada em laboratório (NBR 16972)?'
    ],
    answerParagraphs: [
      `Para **compras, logística de caminhões e orçamento comercial**, a Brasil Terra utiliza seus **fatores operacionais de expedição** (tabela abaixo), que refletem o material nas condições práticas de carregamento no pátio.`,
      `Já para **cálculo estritamente laboratorial de padiolas secas em central de concreto**, o laudo **Sotec Minas STM 0597/26** determinou também a **Massa Unitária Solta Seca em Estufa (ABNT NBR 16972:2021)**, obtendo **1,377 t/m³ na Brita 0** e **1,347 t/m³ na Brita 1** (valores naturalmente menores por excluir umidade natural e adensamento de transporte).`
    ],
    table: {
      caption: 'Fatores operacionais vigentes (compra/logística) e referência seca laboratorial',
      headers: ['Agregado', 'Fator Operacional (Expedição)', '10 t equivalem a', 'Ref. Seca Estufa (NBR 16972)'],
      rows: [
        [
          'Pó de Pedra',
          fPo,
          MATERIAL_FACTORS['po-de-pedra'] ? `${formatPtNumber(10 / MATERIAL_FACTORS['po-de-pedra'])} m³` : 'Sob consulta',
          '—'
        ],
        [
          'Brita 0',
          fB0,
          MATERIAL_FACTORS['brita-0'] ? `${formatPtNumber(10 / MATERIAL_FACTORS['brita-0'])} m³` : 'Sob consulta',
          '1,377 t/m³ (seca em estufa)'
        ],
        [
          'Brita 1',
          fB1,
          MATERIAL_FACTORS['brita-1'] ? `${formatPtNumber(10 / MATERIAL_FACTORS['brita-1'])} m³` : 'Sob consulta',
          '1,347 t/m³ (seca em estufa)'
        ],
        [
          'Bica Corrida',
          fBC,
          MATERIAL_FACTORS['bica-corrida'] ? `${formatPtNumber(10 / MATERIAL_FACTORS['bica-corrida'])} m³` : 'Sob consulta',
          '—'
        ],
        [
          'Pedra de Mão',
          fPM,
          MATERIAL_FACTORS['pedra-de-mao'] ? `${formatPtNumber(10 / MATERIAL_FACTORS['pedra-de-mao'])} m³` : 'Sob consulta',
          '—'
        ]
      ]
    },
    sources: [
      { study: 'Expedição Brasil Terra & Sotec Minas STM 0597/26', norm: 'ABNT NBR 16972:2021' }
    ],
    followUpQuestions: [
      'Quanto pesa 25 m³ de Brita 1?',
      'Converter 30 toneladas de Bica Corrida em m³'
    ],
    actions: [
      { label: 'Abrir Calculadora m³ ↔ t', href: '/calculadora', variant: 'primary' }
    ]
  },

  // =========================================================================
  // 4. CONCRETO ESTRUTURAL, BOMBEÁVEL, TRAÇOS & CORREÇÃO DE AREIA
  // =========================================================================
  {
    id: 'concreto-visao-geral-todos-tracos',
    category: 'concreto',
    title: 'Traços Homologados de Concreto (fck 15, 20, 25 e 30 MPa — STM 0597/26)',
    materials: ['brita-0', 'brita-1'],
    topics: ['concreto-tracos'],
    keywords: [
      'todos os tracos',
      'cartas traco',
      '15 a 30 mpa',
      'tabela de tracos',
      'consumo de cimento',
      'dosagem de concreto',
      'resistencia 28 dias'
    ],
    questionVariants: [
      'Quais são os traços de concreto de 15 a 30 MPa?',
      'Ver comparativo de todos os traços de 15 a 30 MPa',
      'Qual o consumo de cimento e brita por m³ de concreto?'
    ],
    answerParagraphs: [
      `O estudo de dosagem experimental **Sotec Minas STM 0597/26 (Fevereiro/2026)** homologou 4 Cartas Traço de concreto bombeável e convencional (**slump 110 ± 30 mm**, cimento **CP III 32 RS CSN**) utilizando **Brita 0** e **Brita 1** da pedreira de Pirapora/MG:`,
      `Todas as classes superaram o respectivo **fck** aos 28 dias, atingindo até **35,40 MPa** na carta operacional **TRA 09** (e **37,9–38,8 MPa** na curva experimental com a/c = 0,57). *(Dica: você também pode digitar no chat "consumo para 6 m³ de concreto 25 MPa" ou "traço 30 MPa por saco" para cálculo automático!).*`
    ],
    table: {
      caption: 'Resumo das 4 Cartas Traço por 1,00 m³ de concreto (STM 0597/26)',
      headers: ['Classe (Carta)', 'a/c', 'Cimento', 'Areia', 'Brita 0', 'Brita 1', 'Água', 'Ruptura 28d'],
      rows: [
        ['fck 15 MPa (TRA 06)*', '0,81', '278 kg', '870 kg', '420 kg', '524 kg', '226 L', '18,14 MPa'],
        ['fck 20 MPa (TRA 07)**', '0,70', '312 kg', '808 kg', '446 kg', '552 kg', '219 L', '27,12 MPa'],
        ['fck 25 MPa (TRA 08)', '0,63', '330 kg', '774 kg', '456 kg', '588 kg', '209 L', '32,66 MPa'],
        ['fck 30 MPa (TRA 09)', '0,58', '350 kg', '764 kg', '460 kg', '594 kg', '202 L', '35,40 MPa']
      ]
    },
    technicalNote:
      '*TRA 06 (15 MPa): apenas concreto simples/não armado (contrapisos e lastros). **Para concreto armado em CAA I, a ABNT NBR 6118 exige relação a/c ≤ 0,65 (atendida diretamente nos traços fck 25 MPa e fck 30 MPa). Valide sempre o traço com o engenheiro responsável da obra.',
    sources: [
      {
        study: 'Sotec Minas · Rel. STM 0597/26 (Fev/2026)',
        norm: 'ABNT NBR 7211:2022 · NBR 6118 · NBR 5739:2018'
      }
    ],
    followUpQuestions: [
      'Qual o traço de concreto 25 MPa por m³ e na betoneira?',
      'Qual o traço para concreto fck 30 MPa?',
      'Quanto gasto de material para 5 m³ de concreto 25 MPa?'
    ]
  },

  {
    id: 'concreto-conformidade-nbr7211-bombeavel',
    category: 'concreto',
    title: 'Conformidade com a ABNT NBR 7211:2022 e Concreto Bombeável',
    materials: ['brita-0', 'brita-1'],
    topics: ['concreto-tracos', 'indice-forma', 'pureza-limpeza'],
    keywords: [
      'nbr 7211',
      'concreto bombeavel',
      'bombeamento',
      'concreteira',
      'concreto usinado',
      'aprovado para concreto',
      'trabalhabilidade'
    ],
    questionVariants: [
      'As britas atendem à ABNT NBR 7211 para concreto bombeável?',
      'Quais os parâmetros da Brita 0 e Brita 1 na NBR 7211?',
      'Posso usar a brita da Brasil Terra em concreteira e concreto bombeado?'
    ],
    answerParagraphs: [
      `**Sim, com aprovação integral.** Os agregados graúdos **Brita 0** e **Brita 1** atendem a todos os requisitos geométricos, físicos e de limpeza exigidos pela **ABNT NBR 7211:2022** para concreto estrutural convencional e bombeável:`,
      `1. **Excelente Bombeabilidade (Forma Cúbica):** Índice de forma por paquímetro (*NBR 7809*) de **1,9 (Brita 0)** e **2,2 (Brita 1)** — muito abaixo do limite **≤ 3,0**, reduzindo o atrito interno na tubulação de bombeamento e a demanda de água para atingir **slump 110 ± 30 mm**.\n2. **Zona de Transição Limpa (Aderência Pasta-Agregado):** Pulverulento de **0,39% e 0,31%** (**≤ 1,0%**) e torrões de argila de **0,08% e 0,03%** (**≤ 1,0%**), evitando retração e fissuração.\n3. **Resistência Mecânica:** Abrasão Los Angeles de **38,4% e 36,6%** (**< 50%**), suportando concretos estruturais testados acima de **35 MPa**.`
    ],
    highlights: [
      { label: 'Forma NBR 7809 (≤ 3,0)', value: '1,9 (B0) · 2,2 (B1)' },
      { label: 'Pulverulento (≤ 1,0%)', value: '0,39% (B0) · 0,31% (B1)' },
      { label: 'Slump Bombeável Testado', value: '110 ± 30 mm' }
    ],
    sources: [
      { study: 'Sotec Minas STM 0597/26 (2026) & Qualytec (2024)', norm: 'ABNT NBR 7211:2022' }
    ],
    followUpQuestions: [
      'Quais são os traços de concreto de 15 a 30 MPa?',
      'Como o Pó de Pedra corrige a areia fina do Rio São Francisco?'
    ]
  },

  {
    id: 'concreto-correcao-areia-fina-po-de-pedra',
    category: 'concreto',
    title: 'Uso do Pó de Pedra para Corrigir a Areia Fina Regional (Rio São Francisco)',
    materials: ['po-de-pedra'],
    topics: ['areia-correcao', 'concreto-tracos', 'pureza-limpeza', 'premoldados-pavers'],
    keywords: [
      'areia fina',
      'rio sao francisco',
      'modulo de finura 1.59',
      'corrigir areia',
      'mistura areia e po de pedra',
      'economizar cimento',
      'empacotamento'
    ],
    questionVariants: [
      'Como o Pó de Pedra corrige a areia fina do Rio São Francisco?',
      'Posso usar Pó de Pedra para corrigir a areia fina do Rio São Francisco?',
      'Posso misturar Pó de Pedra na areia para fazer concreto ou blocos?'
    ],
    answerParagraphs: [
      `**Sim — essa é uma solução técnica altamente vantajosa em Pirapora e região.** O laudo **Sotec Minas STM 0597/26** demonstrou que a **Areia Natural do Rio São Francisco** disponível regionalmente é **excessivamente fina (Módulo de Finura = 1,59)**, ficando abaixo da zona ótima da **ABNT NBR 7211**, com Equivalente de Areia de **73,9%** e **1,19%** de torrões de argila.`,
      `Em contrapartida, o **Pó de Pedra da Brasil Terra** possui **Equivalente de Areia de 91,2%** (*Qualytec 2024*) — muito mais limpo que a própria areia natural — e grãos minerais angulares isentos de argila plástica. Uma **composição mista de aproximadamente 70%–80% de Areia Natural + 20%–30% de Pó de Pedra** (ajustada mediante ensaio granulométrico de dosagem) eleva o Módulo de Finura para a Zona Utilizável/Ótima da NBR 7211, melhora o empacotamento granular e permite otimizar o consumo de água e cimento em concreteiras e fábricas de pré-moldados.`
    ],
    highlights: [
      { label: 'Areia Natural Regional', value: 'MF 1,59 (Muito Fina) · EA 73,9%' },
      { label: 'Pó de Pedra Brasil Terra', value: 'EA 91,2% (Ultra-limpo)' },
      { label: 'Mescla Típica Sugerida', value: '20% a 30% Pó de Pedra (c/ dosagem)' }
    ],
    sources: [
      {
        study: 'Cruzamento Técnico: Sotec STM 0597/26 (2026) + Qualytec (2024)',
        norm: 'ABNT NBR 7211:2022 · DNER-ME 054/97'
      }
    ],
    followUpQuestions: [
      'Quais as especificações de laudo de Pó de Pedra?',
      'Qual agregado usar para blocos, pavers e pré-moldados?'
    ],
    actions: [
      {
        label: 'Cotar Pó de Pedra no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[0].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'concreto-curva-abrams-experimental',
    category: 'concreto',
    title: 'Curva Experimental de Abrams dos Agregados (STM 0597/26)',
    materials: ['brita-0', 'brita-1'],
    topics: ['concreto-tracos', 'estudos-laudos'],
    keywords: [
      'curva de abrams',
      'equacao de abrams',
      'regressao',
      'relacao agua cimento',
      'tracos experimentais',
      'tra 01',
      'tra 05',
      '38.8 mpa'
    ],
    questionVariants: [
      'Qual a Curva de Abrams obtida no estudo de concreto?',
      'Qual a resistência máxima atingida nos ensaios experimentais de concreto?'
    ],
    answerParagraphs: [
      `No desenvolvimento experimental **Sotec Minas STM 0597/26** (cimento **CP III 32 RS CSN**, slump **120–130 mm**), foram moldados cinco pontos experimentais variando a relação água/cimento (**a/c de 0,928 a 0,570**), atingindo **37,9 a 38,8 MPa aos 28 dias** no ponto mais rico (**a/c = 0,570**, 344–345 kg/m³ de cimento).`,
      `As regressões exponenciais ajustadas apresentaram elevada correlação (**R² = 0,9775** aos 28 dias e **R² = 0,9671** aos 7 dias): **fc28 = 305,73 · e^(-3,5895 · a/c)** e **fc7 = 307,07 · e^(-4,1074 · a/c)**.`
    ],
    highlights: [
      { label: 'Faixa a/c Ensaiada', value: '0,570 a 0,928' },
      { label: 'Pico Experimental 28d', value: '37,9 – 38,8 MPa' },
      { label: 'Ajuste Curva (R²)', value: '0,9775 (Alta correlação)' }
    ],
    sources: [{ study: 'Sotec Minas STM 0597/26 (Fev/2026)', norm: 'ABNT NBR 5738 · NBR 5739' }],
    followUpQuestions: [
      'Quais são os traços de concreto de 15 a 30 MPa?',
      'Qual o traço para concreto fck 30 MPa?'
    ]
  },

  {
    id: 'concreto-qual-brita-escolher-elemento',
    category: 'concreto',
    title: 'Qual Brita Usar em Lajes, Pilares, Vigas, Fundações e Contrapisos?',
    materials: ['brita-0', 'brita-1', 'pedra-de-mao'],
    topics: ['concreto-tracos'],
    keywords: [
      'laje',
      'pilar',
      'viga',
      'sapata',
      'fundacao',
      'radier',
      'contrapiso',
      'qual brita usar no concreto',
      'armadura densa'
    ],
    questionVariants: [
      'Qual brita usar para laje, viga, pilar e fundação?',
      'Devo usar Brita 0, Brita 1 ou as duas misturadas no concreto?'
    ],
    answerParagraphs: [
      `A escolha do agregado graúdo depende do espaçamento das armaduras, da espessura da peça e do método de lançamento:`,
      `• **Composição Brita 0 + Brita 1 (~44% B0 + ~56% B1):** é o padrão técnico ideal para **concreto estrutural e bombeável (lajes, vigas, pilares, sapatas e radier)**, utilizado em todas as cartas traço homologadas de **15 a 30 MPa**, pois combina o esqueleto resistente da Brita 1 com o preenchimento de vazios da Brita 0.\n• **Apenas Brita 0 (DMC 12,5 mm):** ideal para **peças delgadas, armaduras muito densas, vergas, graute, contrapisos e pré-moldados**.\n• **Brita 1 + Pedra de Mão:** indicada para **fundações pesadas e concreto ciclópico** (até 30% de pedra de mão limpa em grandes blocos não armados).`
    ],
    followUpQuestions: [
      'Qual o traço de concreto 25 MPa por m³ e na betoneira?',
      'Qual a diferença entre Brita 0 e Brita 1?'
    ]
  },

  // =========================================================================
  // 5. PAVIMENTAÇÃO, PRÉ-MOLDADOS, DRENAGEM, CONTENÇÕES E FERROVIA
  // =========================================================================
  {
    id: 'pav-asfalto-cbuq-pmf',
    category: 'pavimentacao',
    title: 'Aplicação em Concreto Asfáltico (CBUQ) e Pré-Misturado a Frio (PMF)',
    materials: ['brita-1', 'brita-0', 'po-de-pedra'],
    topics: ['pavimentacao-asfalto', 'indice-forma', 'los-angeles', 'pureza-limpeza'],
    keywords: [
      'asfalto',
      'cbuq',
      'pmf',
      'massa asfaltica',
      'usina de asfalto',
      'dnit 031',
      'dnit 153',
      'adesividade',
      'cap',
      'dope'
    ],
    questionVariants: [
      'Os agregados servem para asfalto CBUQ e PMF?',
      'Posso usar Brita 1, Brita 0 e Pó de Pedra em usina de asfalto (DNIT 031)?'
    ],
    answerParagraphs: [
      `**Sim.** O conjunto **Brita 1**, **Brita 0** e **Pó de Pedra** apresenta três parâmetros de excelência para misturas betuminosas (**DNIT 031/2006-ES** para CBUQ e **DNIT 153/2010-ES** para PMF):`,
      `1. **Elevada Cubicidade:** Índices de forma de **0,78 (Brita 1)** e **0,83 (Brita 0)** — muito acima do mínimo **≥ 0,50** do DNIT, proporcionando forte intertravamento mineral e resistência à trilha de roda.\n2. **Fração Fina Ultra-Limpa:** Pó de Pedra com **Equivalente de Areia de 91,2%** (mínimo DNIT: **≥ 55%**).\n3. **Desgaste Los Angeles:** **36,6% e 38,4%**, atendendo ao limite padrão **≤ 50%** (e até especificações **≤ 40%**).`
    ],
    highlights: [
      { label: 'Forma DNIT (≥ 0,50)', value: '0,78 (B1) · 0,83 (B0)' },
      { label: 'Equiv. Areia Pó (≥ 55%)', value: '91,2%' },
      { label: 'Los Angeles (≤ 40–50%)', value: '36,6% e 38,4%' }
    ],
    technicalNote:
      'Recomendação de projeto asfáltico: por tratar-se de Arenito Arcósio (rocha silicosa), realizar no projeto Marshall da obra o ensaio de adesividade ao ligante CAP específico (DNER-ME 078/079), definindo uso de melhorador de adesividade (dope) se necessário, e conferir caso o edital fixe limite especial de LA ≤ 30%.',
    sources: [
      { study: 'Qualytec Engenharia (Abr/2024)', norm: 'DNIT 031/2006-ES · DNIT 153/2010-ES' }
    ],
    followUpQuestions: [
      'E para Tratamentos Superficiais (TSS, TSD e TST)?',
      'Qual material usar para base de estrada e pátio de caminhões?'
    ]
  },

  {
    id: 'pav-tratamento-superficial',
    category: 'pavimentacao',
    title: 'Aplicação em Tratamentos Superficiais (TSS, TSD e TST)',
    materials: ['brita-1', 'brita-0'],
    topics: ['tratamento-superficial', 'indice-forma', 'los-angeles'],
    keywords: [
      'tratamento superficial',
      'tss',
      'tsd',
      'tst',
      'dnit 146',
      'dnit 147',
      'dnit 148',
      'capa selante'
    ],
    questionVariants: [
      'E para Tratamentos Superficiais (TSS, TSD e TST)?',
      'As britas atendem pavimentação por TSD ou TST?'
    ],
    answerParagraphs: [
      `Para **Tratamentos Superficiais Simples, Duplos ou Triplos (DNIT 146, 147 e 148-ES)**, a **Brita 1** e a **Brita 0** oferecem **excelente cubicidade (IF = 0,78 e 0,83)** e **baixíssimo pó aderido aos grãos (0,31% e 0,39% de material pulverulento)**, dois fatores essenciais para boa ancoragem mecânica e recobrimento pelo ligante asfáltico.`,
      `Como ponto obrigatório de conferência prévia, verifique o limite de **Abrasão Los Angeles** exigido no edital da obra: especificações que admitem **LA ≤ 40%** são atendidas pelos valores de **36,6% (Brita 1)** e **38,4% (Brita 0)**, enquanto editais rodoviários que fixam teto estrito **LA ≤ 30%** exigem validação prévia junto à fiscalização, além do ensaio de adesividade com a emulsão/CAP.`
    ],
    sources: [
      { study: 'Qualytec (Abr/2024) · Sotec STM 0597/26 (2026)', norm: 'DNIT 146 / 147 / 148-ES' }
    ],
    followUpQuestions: [
      'Os agregados servem para asfalto CBUQ e PMF?',
      'Qual material usar para base de estrada e pátio de caminhões?'
    ]
  },

  {
    id: 'pav-bases-subbases-patios-estradas',
    category: 'pavimentacao',
    title: 'Bases, Sub-Bases, Estradas Rurais e Pátios de Caminhões',
    materials: ['bica-corrida', 'po-de-pedra', 'brita-1'],
    topics: ['pavimentacao-base'],
    keywords: [
      'base',
      'sub-base',
      'patio',
      'caminhao',
      'carreta',
      'estrada',
      'acesso',
      'loteamento',
      'terraplenagem',
      'dnit 141',
      'cascalhar'
    ],
    questionVariants: [
      'Qual material usar para base de estrada e pátio de caminhões?',
      'Qual o melhor material para cascalhar estrada, estacionamento ou pátio logístico?'
    ],
    answerParagraphs: [
      `O material mais indicado é a **Bica Corrida** — ou composições graduadas sob medida entre **Brita 1, Brita 0 e Pó de Pedra**.`,
      `Por reunir britas angulares cúbicas (**LA 36,6%–38,4%**, muito abaixo do teto **≤ 55%** da **DNIT 141/2022-ES**) preenchidas por finos britados puros (**Equivalente de Areia 91,2%**, sem plasticidade argilosa), a camada compactada atinge excelente fechamento superficial, estabilidade estrutural e resistência a chuvas em **bases urbanas/rodoviárias, pátios de manobra de carretas, acessos industriais e estradas vicinais**.`
    ],
    highlights: [
      { label: 'Material Recomendado', value: 'Bica Corrida' },
      { label: 'Fator Operacional', value: fBC },
      { label: 'Abrasão LA da Rocha', value: '36,6–38,4% (DNIT ≤ 55%)' }
    ],
    followUpQuestions: [
      'Quanto pesa 50 m³ de Bica Corrida?',
      'Quais as especificações de laudo de Bica Corrida?'
    ],
    actions: [
      {
        label: 'Cotar Bica Corrida no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[3].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'pav-premoldados-pavers-blocos',
    category: 'pavimentacao',
    title: 'Pré-Moldados, Blocos Estruturais, Pavers e Artefatos de Cimento',
    materials: ['po-de-pedra', 'brita-0'],
    topics: ['premoldados-pavers', 'pureza-limpeza'],
    keywords: [
      'blocos',
      'pavers',
      'intertravado',
      'bloquete',
      'pre-moldados',
      'artefatos de cimento',
      'meio-fio',
      'tubos de concreto',
      'fabrica de blocos'
    ],
    questionVariants: [
      'Qual agregado usar para blocos, pavers e pré-moldados?',
      'Quais materiais vocês recomendam para fábrica de blocos e assentamento de piso intertravado?'
    ],
    answerParagraphs: [
      `Para a indústria de **pré-moldados, blocos de concreto, pavers, meios-fios e tubos**, a dupla ideal é **Pó de Pedra + Brita 0 (Pedrisco)**:`,
      `• **Na fabricação das peças:** a pureza mineral do Pó de Pedra (**EA = 91,2%**) combinada à limpeza e geometria da Brita 0 (**DMC 12,5 mm**, **IF = 1,9 ABNT / 0,83 DNIT**, apenas **0,08%** de torrões e **0,39%** de pulverulento) proporciona excelente compacidade na vibro-prensa, ganho rápido de resistência na desforma e menor consumo de cimento.\n• **No assentamento de pisos intertravados (pavers):** o **Pó de Pedra** forma um colchão de assentamento estável que não sofre recalque por expansão de argila.`
    ],
    highlights: [
      { label: 'Fino Limpo', value: `Pó de Pedra · EA 91,2% (${fPo})` },
      { label: 'Pedrisco Cúbico', value: `Brita 0 · DMC 12,5 mm (${fB0})` }
    ],
    followUpQuestions: [
      'Como o Pó de Pedra corrige a areia fina do Rio São Francisco?',
      'Qual a diferença entre Brita 0 e Pó de Pedra?'
    ]
  },

  {
    id: 'infra-drenagem-gabioes-arrimo',
    category: 'pavimentacao',
    title: 'Gabiões, Muros de Arrimo, Enrocamentos e Drenagem',
    materials: ['pedra-de-mao', 'brita-1'],
    topics: ['drenagem-contencao', 'absorcao-densidade'],
    keywords: [
      'gabiao',
      'muro de arrimo',
      'enrocamento',
      'contencao',
      'drenagem',
      'dreno',
      'trincheira drenante',
      'talude',
      'dissipador'
    ],
    questionVariants: [
      'Qual material indicar para gabiões, muros de arrimo e drenagem?',
      'Qual pedra usar para dreno francês / trincheira drenante e contenção?'
    ],
    answerParagraphs: [
      `A especificação divide-se conforme a função hidráulica ou geotécnica da estrutura:`,
      `• **Gabiões, Muros de Arrimo, Enrocamentos e Dissipadores:** utilize a **Pedra de Mão**. Sua elevada massa específica aparente (**2,680 g/cm³** ≥ 2,4 g/cm³), baixíssima absorção (**0,67%**) e resistência ao choque (**4,2%**) garantem alto peso próprio por m³ em estruturas de gravidade e durabilidade submersa.\n• **Trincheiras Drenantes, Dreno Francês e Colchões de Drenagem:** utilize a **Brita 1**. Por ter granulometria uniforme (**DMC 19,5 mm**, 97% retido acima de 9,5 mm) e apenas **0,31% de material pulverulento**, mantém alta permeabilidade sem colmatar a manta geotêxtil.`
    ],
    highlights: [
      { label: 'Contenção / Gabião', value: 'Pedra de Mão (2,680 g/cm³)' },
      { label: 'Trincheira Drenante', value: 'Brita 1 (0,31% finos)' }
    ],
    followUpQuestions: [
      'Quais as especificações de laudo de Pedra de Mão?',
      'Quais as especificações de laudo de Brita 1?'
    ]
  },

  {
    id: 'infra-lastro-ferroviario',
    category: 'pavimentacao',
    title: 'Enquadramento para Lastro Ferroviário',
    materials: ['rocha-matriz', 'pedra-de-mao', 'brita-1'],
    topics: ['ferrovia-lastro', 'absorcao-densidade'],
    keywords: [
      'lastro ferroviario',
      'ferrovia',
      'via permanente',
      'trilho',
      'fca',
      'nbr 7418',
      'nbr 5564'
    ],
    questionVariants: [
      'A rocha ou brita atende especificações de lastro ferroviário?',
      'Vocês fornecem brita para ferrovia (FCA / NBR 5564)?'
    ],
    answerParagraphs: [
      `Nos ensaios históricos realizados pela **Solocap** sobre fragmentos da rocha matriz (*Pedra Roxa / Arenito Arcósio*), o material **atendeu** aos requisitos de **massa específica aparente (2,680 g/cm³ ≥ 2,4 g/cm³)**, **absorção de água (0,67% < 1,0%)** e **resistência ao choque (4,2%)**.`,
      `Contudo, a aplicação em **lastro ferroviário de via permanente** (*ABNT NBR 5564 / antiga NBR 7418*) possui exigências específicas de faixa granulométrica ferroviária, porosidade aparente estrita (**< 1,0%**, tendo a amostra histórica registrado **1,13%**) e limites próprios de abrasão Los Angeles (**≤ 30%** em diversas concessionárias vs. **36,6%** na Brita 1 comercial). Por isso, demandas ferroviárias requerem consulta prévia, campanha de britagem dedicada e homologação de lote junto à concessionária.`
    ],
    sources: [{ study: 'Solocap · Qualytec (2024)', norm: 'ABNT NBR 7418 / NBR 5564' }],
    followUpQuestions: [
      'Qual material indicar para gabiões, muros de arrimo e drenagem?',
      'Qual a Abrasão Los Angeles da Brita 0 e da Brita 1?'
    ]
  },

  {
    id: 'guia-qual-material-escolher-obra',
    category: 'materiais',
    title: 'Guia Rápido — Qual Material Escolher para Cada Tipo de Obra?',
    materials: ['po-de-pedra', 'brita-0', 'brita-1', 'bica-corrida', 'pedra-de-mao'],
    topics: [
      'concreto-tracos',
      'pavimentacao-base',
      'pavimentacao-asfalto',
      'premoldados-pavers',
      'drenagem-contencao'
    ],
    keywords: [
      'qual material escolher',
      'qual material usar',
      'indicacao por obra',
      'recomendacao',
      'guia de aplicacao'
    ],
    questionVariants: [
      'Qual material escolher para cada tipo de obra?',
      'Me ajude a escolher o agregado certo para minha obra'
    ],
    answerParagraphs: [
      `Confira a recomendação direta do portfólio Brasil Terra por finalidade construtiva:`
    ],
    table: {
      caption: 'Matriz rápida de recomendação técnica por aplicação',
      headers: ['Etapa / Tipo de Obra', 'Agregado(s) Recomendado(s)', 'Motivo Técnico'],
      rows: [
        ['Concreto Estrutural / Bombeável (15–30 MPa)', 'Brita 1 + Brita 0', 'Homologados até 35,4–38,8 MPa (NBR 7211)'],
        ['Lajes Delgadas, Armadura Densa e Contrapiso', 'Brita 0 (Pedrisco)', 'DMC 12,5 mm e excelente preenchimento (IF 1,9)'],
        ['Blocos, Pavers, Tubos e Calçadas', 'Pó de Pedra + Brita 0', 'Pureza EA 91,2% e zero contaminação argilosa'],
        ['Correção de Areia Fina Regional', 'Pó de Pedra (20–30%)', 'Eleva o MF 1,59 da areia natural e otimiza cimento'],
        ['Bases, Sub-bases, Estradas e Pátios Pesados', 'Bica Corrida', 'Curva graduada p/ alta compactação mecânica'],
        ['Asfalto Usinado (CBUQ / PMF)', 'Brita 1 + Brita 0 + Pó', 'IF 0,78–0,83 DNIT, EA 91,2% e LA ≤ 40%'],
        ['Trincheiras Drenantes e Dreno Francês', 'Brita 1', 'Alta permeabilidade e apenas 0,31% de finos'],
        ['Gabiões, Muros de Arrimo e Concreto Ciclópico', 'Pedra de Mão', 'Alta densidade (2,680 g/cm³) e absorção 0,67%']
      ]
    },
    followUpQuestions: [
      'Quais são os traços de concreto de 15 a 30 MPa?',
      'Quanto pesa 1 m³ de cada material da Brasil Terra?'
    ]
  },

  // =========================================================================
  // 6. OS 4 ESTUDOS E LAUDOS TÉCNICOS
  // =========================================================================
  {
    id: 'estudos-visao-geral-4-laudos',
    category: 'estudos',
    title: 'Os 4 Estudos e Laudos Técnicos da Base Documental',
    materials: ['po-de-pedra', 'brita-0', 'brita-1', 'pedra-de-mao', 'rocha-matriz'],
    topics: ['estudos-laudos'],
    keywords: [
      '4 estudos',
      'quatro estudos',
      'laudos tecnicos',
      'laboratorios',
      'qualytec',
      'sotec minas',
      'solocap',
      'ifnmg',
      'ufv',
      'documentacao tecnica'
    ],
    questionVariants: [
      'Quais são os 4 estudos e laudos técnicos da Brasil Terra?',
      'Quais laboratórios ensaiaram os materiais da pedreira?',
      'Os materiais possuem laudos técnicos ABNT e DNIT?'
    ],
    answerParagraphs: [
      `Toda a base técnica deste assistente é fundamentada em **4 estudos e laudos laboratoriais complementares**, cobrindo desde a geologia da rocha matriz até o desempenho final em concreto estrutural e pavimentação:`
    ],
    table: {
      caption: 'Acervo documental de caracterização tecnológica (Pirapora/MG)',
      headers: ['Estudo / Instituição', 'Período', 'Escopo Principal Ensaiado'],
      rows: [
        [
          '1. Qualytec Engenharia (Uberlândia/MG)',
          'Abril/2024',
          'Granulometria (NBR 17054), Abrasão Los Angeles (NBR 16974), Índice de Forma DNIT (ME 424) e Equivalente de Areia do Pó de Pedra (91,2%).'
        ],
        [
          '2. Sotec Minas — Rel. STM 0597/26 (34 pág.)',
          'Fevereiro/2026',
          'Caracterização completa NBR 7211 (Massa específica, Absorção, Massa unitária, Paquímetro NBR 7809, Pulverulento, Torrões) e Cartas Traço de Concreto fck 15 a 30 MPa.'
        ],
        [
          '3. Solocap Geotecnologia Rodoviária',
          'Acervo Rocha',
          'Ensaios na rocha matriz (Pedra Roxa): Massa específica aparente (2,680 g/cm³), Absorção (0,67%), Porosidade e Resistência ao Choque (4,2%).'
        ],
        [
          '4. IFNMG Campus Pirapora & UFV (5º SIC)',
          '2016',
          'Artigo científico caracterizando a jazida de Arenito Arcósio da rodovia de Pirapora/MG frente ao Gnaisse para produção de concreto.'
        ]
      ]
    },
    followUpQuestions: [
      'O que mostra o estudo de concreto da Sotec Minas (2026)?',
      'O que mostra o laudo da Qualytec Engenharia (2024)?',
      'O que mostra o estudo universitário IFNMG / UFV sobre o Arenito Arcósio?'
    ]
  },

  {
    id: 'estudo-detalhe-sotec-2026',
    category: 'estudos',
    title: 'Detalhamento — Estudo Sotec Minas STM 0597/26 (Concreto, Fev/2026)',
    materials: ['brita-0', 'brita-1'],
    topics: ['estudos-laudos', 'concreto-tracos'],
    keywords: [
      'sotec',
      'sotec minas',
      'stm 0597',
      '0597/26',
      'laudo 2026',
      'pedro henrique',
      'wamag',
      'cp iii 32'
    ],
    questionVariants: [
      'O que mostra o estudo de concreto da Sotec Minas (2026)?',
      'Quais ensaios foram feitos no relatório STM 0597/26?'
    ],
    answerParagraphs: [
      `O relatório **STM 0597/26** (34 páginas, emitido em **Fevereiro/2026** pela **Sotec Minas**, sob responsabilidade técnica do Eng. Pedro Henrique A. Oliveira de Sá — **CREA-MG 167787/D**) realizou a caracterização completa conforme **ABNT NBR 7211:2022** e o desenvolvimento experimental de concreto bombeável em central dosadora de Pirapora/MG.`,
      `Com cimento **CP III 32 RS (CSN)** e abatimento **110 ± 30 mm**, comprovou **alta limpeza** das britas (**0,31%–0,39%** pulverulento; **0,03%–0,08%** torrões), **excelente forma no paquímetro** (**1,9** na Brita 0 e **2,2** na Brita 1 em 400 leituras individuais) e resistências reais aos 28 dias de **18,14 MPa (fck 15)**, **27,12 MPa (fck 20)**, **32,66 MPa (fck 25)** e **35,40 MPa (fck 30)** — chegando a **37,9–38,8 MPa** na curva experimental.`
    ],
    sources: [{ study: 'Sotec Minas · Rel. STM 0597/26 (Fev/2026)', norm: 'ABNT NBR 7211:2022 · NBR 5739:2018' }],
    followUpQuestions: [
      'Quais são os traços de concreto de 15 a 30 MPa?',
      'Qual a Curva de Abrams obtida no estudo de concreto?'
    ]
  },

  {
    id: 'estudo-detalhe-qualytec-2024',
    category: 'estudos',
    title: 'Detalhamento — Laudo Qualytec Engenharia (Abril/2024)',
    materials: ['po-de-pedra', 'brita-0', 'brita-1'],
    topics: ['estudos-laudos', 'los-angeles', 'indice-forma', 'pureza-limpeza'],
    keywords: [
      'qualytec',
      'laudo 2024',
      'hwn',
      'luciano barros',
      'uberlandia'
    ],
    questionVariants: [
      'O que mostra o laudo da Qualytec Engenharia (2024)?',
      'Quais os resultados do laudo de abril de 2024 da Qualytec?'
    ],
    answerParagraphs: [
      `O laudo da **Qualytec Engenharia** (Uberlândia/MG, assinado em **26/04/2024** pelo Eng. Luciano Barros — **CREA-MG 109.919**) avaliou amostras de **Brita 1, Brita 0 e Pó de Pedra** procedentes do Britador Brasil Terra Mineração em Pirapora/MG:`,
      `• **Brita 1:** DMC **19,5 mm**, MF **7,0**, Abrasão Los Angeles **36,6%** (*NBR 16974:2021*, Grad. B) e Índice de Forma **0,78** (*DNIT ME 424/2020*).\n• **Brita 0:** DMC **12,5 mm**, MF **6,1**, Abrasão Los Angeles **38,4%** (Grad. C) e Índice de Forma **0,83**.\n• **Pó de Pedra:** Equivalente de Areia médio documentado de **91,2%** (*DNER-ME 054/97*, determinações individuais entre 91,2% e 92,9%).`
    ],
    sources: [{ study: 'Qualytec Engenharia (Abr/2024)', norm: 'ABNT NBR 17054 · NBR 16974 · DNIT ME 424 · DNER-ME 054' }],
    followUpQuestions: [
      'Qual a Abrasão Los Angeles da Brita 0 e da Brita 1?',
      'Os agregados servem para asfalto CBUQ e PMF?'
    ]
  },

  {
    id: 'estudo-detalhe-ifnmg-ufv-2016',
    category: 'estudos',
    title: 'Detalhamento — Estudo Acadêmico IFNMG Pirapora & UFV (5º SIC, 2016)',
    materials: ['rocha-matriz', 'brita-1'],
    topics: ['estudos-laudos', 'los-angeles'],
    keywords: [
      'ifnmg',
      'ufv',
      'universidade',
      'artigo cientifico',
      '2016',
      'sic 2016',
      'fabio generoso',
      'gnaisse',
      '15%'
    ],
    questionVariants: [
      'O que mostra o estudo universitário IFNMG / UFV sobre o Arenito Arcósio?',
      'Existe pesquisa acadêmica sobre a pedra da região de Pirapora?'
    ],
    answerParagraphs: [
      `Publicado nos anais do **5º Seminário de Iniciação Científica (SIC 2016)** por professores do curso de Edificações do **IFNMG Campus Pirapora** (Fábio José Generoso, Frank Alison de Carvalho e Wanderson Gonçalves Machado) em parceria com o Laboratório de Materiais de Construção da **Universidade Federal de Viçosa (UFV)**, o estudo avaliou o **Arenito Arcósio** da rodovia de Pirapora/MG frente ao **Gnaisse** (Ervália/MG) visando concretos de 25 MPa.`,
      `Na caracterização mecânica publicada, a amostra de Arenito Arcósio apresentou **Abrasão Los Angeles de 15%**, superando em resistência ao desgaste o Gnaisse de referência (**32%**), qualificando mineralogicamente a jazida para concretos de Cimento Portland — potencial que foi posteriormente consolidado em escala industrial pelas rupturas de até **35,4–38,8 MPa** no laudo **Sotec STM 0597/26**.`
    ],
    sources: [{ study: '5º SIC IFNMG Campus Pirapora / UFV (2016)', norm: 'Ensaio Abrasão Los Angeles' }],
    followUpQuestions: [
      'O que mostra o estudo de concreto da Sotec Minas (2026)?',
      'Que tipo de rocha é extraída na pedreira Brasil Terra?'
    ]
  },

  // =========================================================================
  // 7. COMERCIAL, LOCALIZAÇÃO E REGIÃO ATENDIDA
  // =========================================================================
  {
    id: 'comercial-localizacao-regiao',
    category: 'comercial',
    title: 'Localização da Pedreira, Contato e Cidades Atendidas',
    materials: ['po-de-pedra', 'brita-0', 'brita-1', 'bica-corrida', 'pedra-de-mao'],
    topics: ['comercial-logistica'],
    keywords: [
      'onde fica',
      'endereco',
      'localizacao',
      'pirapora',
      'buritizeiro',
      'varzea da palma',
      'lassance',
      'norte de minas',
      'br 496',
      'telefone',
      'whatsapp',
      'contato',
      'regiao atendida'
    ],
    questionVariants: [
      'Onde fica a pedreira e quais cidades vocês atendem?',
      'Qual o endereço e telefone da Brasil Terra em Pirapora?',
      'Vocês atendem Buritizeiro, Várzea da Palma e Norte de Minas?'
    ],
    answerParagraphs: [
      `A unidade industrial e jazida própria da **${COMPANY.name}** está localizada na **${COMPANY.addressLine1} — ${COMPANY.addressLine2}**, com acesso rodoviário estratégico para escoamento de cargas.`,
      `Atendemos construtoras, concreteiras, prefeituras, obras rodoviárias, fábricas de pré-moldados e obras particulares em **Pirapora, Buritizeiro, Várzea da Palma, Lassance e em todo o Norte de Minas Gerais**, diretamente pelo WhatsApp **${COMPANY.phoneDisplay}** ou pelo formulário de cotação online.`
    ],
    highlights: [
      { label: 'Unidade / Jazida', value: 'BR 496 · Km 4,5 — Pirapora/MG' },
      { label: 'WhatsApp Comercial', value: COMPANY.phoneDisplay },
      { label: 'Abrangência', value: 'Pirapora e Norte de Minas' }
    ],
    followUpQuestions: [
      'Quais materiais a Brasil Terra produz e fornece?',
      'Quanto pesa 1 m³ de cada material da Brasil Terra?'
    ],
    actions: [
      {
        label: 'Falar no WhatsApp Comercial',
        href: buildWhatsAppUrl(),
        variant: 'whatsapp',
        external: true
      },
      { label: 'Abrir Formulário de Cotação', href: '/contato#cotacao', variant: 'outline' }
    ]
  }
];
