export interface MaterialSpecRow {
  label: string;
  value: string;
}

export interface MaterialApplication {
  tag: string;
  title: string;
  description: string;
}

export interface MaterialItem {
  slug: 'po-de-pedra' | 'brita-0' | 'brita-1' | 'bica-corrida' | 'pedra-de-mao';
  index: string;
  code: string;
  name: string;
  category: string;
  dropdownSubtitle: string;
  shortDesc: string;
  heroLead: string;
  overviewTitle: string;
  overviewText: string;
  image: string;
  imageAlt: string;
  isOriginalPhoto: boolean;
  factor: number | null; // t/m³ operacional fixo
  apps: ('concreto' | 'pavimentacao' | 'premoldados' | 'contencao')[];
  cardSpecs: [MaterialSpecRow, MaterialSpecRow];
  datasheet: MaterialSpecRow[];
  applications: [MaterialApplication, MaterialApplication, MaterialApplication];
  comparativeSummary: {
    mainParam: string;
    testIndicators: string;
    typicalUses: string;
    qualityDmc: string;
    qualityMf: string;
    qualityShape: string;
    qualityMetric: string;
    qualitySource: string;
  };
  otherShortSpec: string;
  whatsappConsultText: string;
}

export const COMPANY = {
  name: 'Brasil Terra Mineração',
  phoneDisplay: '(38) 99738-1090',
  phoneHref: 'tel:+5538997381090',
  whatsappNumber: '5538997381090',
  email: 'brasilterramg16@yahoo.com',
  addressShort: 'Rodovia BR 496 · Km 4,5 — Pirapora/MG',
  addressLine1: 'Rodovia BR 496 - Km 4,5 Margem Esquerda',
  addressLine2: 'Pirapora - MG · CEP 39270-000',
  mapsUrl: 'https://maps.app.goo.gl/AWGJ1aWdAZ5XLfm39',
  rockType: 'Arenito Arcósio'
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá! Vim pelo site da Brasil Terra e gostaria de falar com o setor comercial.';
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

export function formatPtNumber(num: number, decimals = 2): string {
  return num.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

export function formatInputPt(num: number): string {
  if (!Number.isFinite(num)) return '';
  const rounded = Math.round(num * 100) / 100;
  return rounded.toString().replace('.', ',');
}

export function parsePtNumber(val: string): number {
  const cleaned = val.trim().replace(/\s+/g, '').replace(',', '.');
  if (!cleaned) return NaN;
  return Number(cleaned);
}

// Ordem granulométrica oficial: Pó de Pedra → Brita 0 → Brita 1 → Bica Corrida → Pedra de Mão
export const MATERIALS: MaterialItem[] = [
  {
    slug: 'po-de-pedra',
    index: '01 · BT',
    code: 'BT-01',
    name: 'Pó de Pedra',
    category: 'Agregado Miúdo Britado',
    dropdownSubtitle: 'Agregado miúdo · Assentamento, bases e artefatos',
    shortDesc:
      'Fino de britagem com alto equivalente de areia (91,2%) para assentamento de pavers, calçadas, artefatos de cimento, bases e misturas.',
    heroLead:
      'Material fino de britagem com elevado grau de pureza mineral para bases, regularização, assentamento de pisos intertravados, pré-moldados e misturas asfálticas.',
    overviewTitle: 'Regularidade fina e Equivalente de Areia de 91,2%.',
    overviewText:
      'Comercializado em m³, o Pó de Pedra da Brasil Terra Mineração destaca-se pela limpeza mineral atestada em laudo, entregando estabilidade, excelente travamento entre grãos finos e baixa contaminação por argilas plásticas.',
    image: '/assets/images/po-de-pedra.jpg',
    imageAlt: 'Amostra original de Pó de Pedra — Brasil Terra Mineração',
    isOriginalPhoto: true,
    factor: 1.5,
    apps: ['premoldados', 'pavimentacao'],
    cardSpecs: [
      { label: 'Equiv. Areia', value: '91,2%' },
      { label: 'Fator', value: '1,50 t/m³' }
    ],
    datasheet: [
      { label: 'Categoria', value: 'Agregado miúdo britado' },
      { label: 'Equivalente de Areia', value: '91,2%' },
      { label: 'Origem', value: 'Rebritagem de Arenito Arcósio' },
      { label: 'Unidade de Comercialização', value: 'Metro cúbico (m³)' },
      { label: 'Fator Operacional (Conversão)', value: '1,50 t/m³' },
      { label: 'Referência Laboratorial', value: 'Qualytec Engenharia · Abril/2024' }
    ],
    applications: [
      {
        tag: 'Aplicação 01',
        title: 'Assentamento de Pavers e Calçadas',
        description:
          'Colchão de assentamento e rejuntamento seco de pisos intertravados, calçadas corporativas, pátios logísticos e vias urbanas.'
      },
      {
        tag: 'Aplicação 02',
        title: 'Fábricas de Pré-Moldados',
        description:
          'Matéria-prima limpa e uniforme para produção industrial de blocos de concreto, bloquetes, tubos e artefatos cimentícios.'
      },
      {
        tag: 'Aplicação 03',
        title: 'Bases, Regularização e Asfalto',
        description:
          'Composição de misturas asfálticas (CBUQ / PMF), estabilização granulométrica de camadas de base e nivelamento fino de terreno.'
      }
    ],
    comparativeSummary: {
      mainParam: 'Agregado miúdo britado',
      testIndicators: 'Equivalente de Areia: 91,2%',
      typicalUses: 'Assentamento de pavers, blocos, bases e misturas',
      qualityDmc: 'Fino de britagem',
      qualityMf: '—',
      qualityShape: '—',
      qualityMetric: 'Equivalente de Areia: 91,2%',
      qualitySource: 'Qualytec Engenharia · Abr/2024'
    },
    otherShortSpec: 'EA 91,2% · Assentamento e bases',
    whatsappConsultText:
      'Olá! Vim pelo site da Brasil Terra e gostaria de consultar disponibilidade e cotação de:\n\n\u00A0\u00A0❖ *Material:* Pó de Pedra (BT-01)'
  },
  {
    slug: 'brita-0',
    index: '02 · BT',
    code: 'BT-02',
    name: 'Brita 0',
    category: 'Agregado Graúdo Fino',
    dropdownSubtitle: 'Agregado graúdo fino · Concretos e pré-moldados',
    shortDesc:
      'Agregado de menor granulometria para concretos finos, contrapisos, blocos, pré-moldados, misturas asfálticas e acabamentos.',
    heroLead:
      'Agregado de menor granulometria produzido em circuito de rebritagem e peneiramento classificatório para concretos, pré-moldados, regularizações e acabamentos.',
    overviewTitle: 'Precisão dimensional e elevado índice de forma (0,83).',
    overviewText:
      'Comercializada em m³, a Brita 0 da Brasil Terra Mineração atende traços de concreto convencional e bombeado fino, contrapisos, fabricação de blocos, artefatos pré-moldados e misturas asfálticas, conforme especificação técnica do projeto.',
    image: '/assets/images/brita-0.jpg',
    imageAlt: 'Amostra original de Brita 0 — Brasil Terra Mineração',
    isOriginalPhoto: true,
    factor: 1.44,
    apps: ['concreto', 'premoldados', 'pavimentacao'],
    cardSpecs: [
      { label: 'DMC', value: '12,5 mm' },
      { label: 'Fator', value: '1,44 t/m³' }
    ],
    datasheet: [
      { label: 'Categoria', value: 'Agregado graúdo fino' },
      { label: 'Dimensão Máxima Característica (DMC)', value: '12,5 mm' },
      { label: 'Módulo de Finura', value: '6,1' },
      { label: 'Índice de Forma', value: '0,83' },
      { label: 'Abrasão Los Angeles', value: '38,4%' },
      { label: 'Fator Operacional (Conversão)', value: '1,44 t/m³' },
      { label: 'Referência Laboratorial', value: 'Qualytec Engenharia · Abril/2024' }
    ],
    applications: [
      {
        tag: 'Aplicação 01',
        title: 'Concretos Finos e Contrapisos',
        description:
          'Ideal para elementos estruturais com armaduras densas, lajes delgadas, vigas esbeltas e contrapisos que requerem excelente preenchimento.'
      },
      {
        tag: 'Aplicação 02',
        title: 'Pré-Moldados e Artefatos',
        description:
          'Amplamente empregada por fábricas de blocos estruturais, pavers, tubos, meios-fios e elementos pré-fabricados de concreto.'
      },
      {
        tag: 'Aplicação 03',
        title: 'Misturas Asfálticas e Regularização',
        description:
          'Utilizada na composição de camadas asfálticas, tratamentos superficiais, envelopamento de tubulações e acabamentos estruturais.'
      }
    ],
    comparativeSummary: {
      mainParam: 'DMC 12,5 mm · MF 6,1',
      testIndicators: 'Forma 0,83 · Los Angeles 38,4%',
      typicalUses: 'Concretos finos, pré-moldados, contrapisos, asfalto',
      qualityDmc: '12,5 mm',
      qualityMf: '6,1',
      qualityShape: '0,83',
      qualityMetric: 'Abrasão Los Angeles: 38,4%',
      qualitySource: 'Qualytec Engenharia · Abr/2024'
    },
    otherShortSpec: 'DMC 12,5 mm · Concretos finos e blocos',
    whatsappConsultText:
      'Olá! Vim pelo site da Brasil Terra e gostaria de consultar disponibilidade e cotação de:\n\n\u00A0\u00A0❖ *Material:* Brita 0 (BT-02)'
  },
  {
    slug: 'brita-1',
    index: '03 · BT',
    code: 'BT-03',
    name: 'Brita 1',
    category: 'Agregado Graúdo',
    dropdownSubtitle: 'Agregado graúdo · Concreto estrutural e obras civis',
    shortDesc:
      'Agregado principal para concreto estrutural, fundações, elementos construtivos, drenagem e obras civis de médio e grande porte.',
    heroLead:
      'Agregado graúdo versátil e amplamente utilizado em concretos estruturais, fundações, pavimentação, drenagem e obras civis de médio e grande porte.',
    overviewTitle: 'Geometria e resistência documentadas para concreto estrutural.',
    overviewText:
      'Comercializada em m³, a Brita 1 é o agregado graúdo padrão da construção civil e de centrais dosadoras de concreto. Seus indicadores físicos foram ensaiados pela Qualytec Engenharia em abril de 2024.',
    image: '/assets/images/brita-1.jpg',
    imageAlt: 'Amostra original de Brita 1 — Brasil Terra Mineração',
    isOriginalPhoto: true,
    factor: 1.43,
    apps: ['concreto', 'pavimentacao', 'contencao'],
    cardSpecs: [
      { label: 'DMC', value: '19,5 mm' },
      { label: 'Fator', value: '1,43 t/m³' }
    ],
    datasheet: [
      { label: 'Categoria', value: 'Agregado graúdo mineral' },
      { label: 'Dimensão Máxima Característica (DMC)', value: '19,5 mm' },
      { label: 'Módulo de Finura', value: '7,0' },
      { label: 'Índice de Forma', value: '0,78' },
      { label: 'Abrasão Los Angeles', value: '36,6%' },
      { label: 'Fator Operacional (Conversão)', value: '1,43 t/m³' },
      { label: 'Referência Laboratorial', value: 'Qualytec Engenharia · Abril/2024' }
    ],
    applications: [
      {
        tag: 'Aplicação 01',
        title: 'Concreto Estrutural e Concreteiras',
        description:
          'Produção de concreto usinado ou virado em obra para pilares, vigas, lajes, pisos industriais, pontes e obras de arte especiais.'
      },
      {
        tag: 'Aplicação 02',
        title: 'Fundações e Elementos Construtivos',
        description:
          'Empregada em sapatas, blocos de coroamento, estacas, radier e estruturas de concreto armado em edificações residenciais, comerciais e industriais.'
      },
      {
        tag: 'Aplicação 03',
        title: 'Drenagem e Obras Civis',
        description:
          'Aplicação frequente em trincheiras drenantes, colchões de drenagem, lastros de regularização e infraestrutura urbana.'
      }
    ],
    comparativeSummary: {
      mainParam: 'DMC 19,5 mm · MF 7,0',
      testIndicators: 'Forma 0,78 · Los Angeles 36,6%',
      typicalUses: 'Concreto estrutural, fundações, obras civis',
      qualityDmc: '19,5 mm',
      qualityMf: '7,0',
      qualityShape: '0,78',
      qualityMetric: 'Abrasão Los Angeles: 36,6%',
      qualitySource: 'Qualytec Engenharia · Abr/2024'
    },
    otherShortSpec: 'DMC 19,5 mm · Concreto estrutural',
    whatsappConsultText:
      'Olá! Vim pelo site da Brasil Terra e gostaria de consultar disponibilidade e cotação de:\n\n\u00A0\u00A0❖ *Material:* Brita 1 (BT-03)'
  },
  {
    slug: 'bica-corrida',
    index: '04 · BT',
    code: 'BT-04',
    name: 'Bica Corrida',
    category: 'Agregado Graduado Misto',
    dropdownSubtitle: 'Agregado graduado · Bases, sub-bases e pavimentação',
    shortDesc:
      'Composição bem graduada de britas e finos de britagem para elevada compactação mecânica em bases, sub-bases, pátios e rodovias.',
    heroLead:
      'Composição graduada de britas e finos de britagem para elevado travamento e compactação mecânica em bases, sub-bases, acessos e pátios.',
    overviewTitle: 'Estabilidade estrutural e fechamento de vazios na compactação.',
    overviewText:
      'Comercializada em m³, a Bica Corrida reúne frações graúdas, intermediárias e finos de britagem que se intertravam sob compactação mecânica, formando camadas de suporte consistentes para pavimentação e infraestrutura.',
    image: '/assets/images/bica-corrida.jpg',
    imageAlt: 'Amostra original de Bica Corrida — Brasil Terra Mineração',
    isOriginalPhoto: true,
    factor: 1.6,
    apps: ['pavimentacao'],
    cardSpecs: [
      { label: 'Composição', value: 'Britas + Finos' },
      { label: 'Fator', value: '1,60 t/m³' }
    ],
    datasheet: [
      { label: 'Categoria', value: 'Agregado graduado misto' },
      { label: 'Composição', value: 'Britas graduadas e finos de britagem' },
      { label: 'Comportamento em Obra', value: 'Intertravamento sob compactação mecânica' },
      { label: 'Unidade de Comercialização', value: 'Metro cúbico (m³)' },
      { label: 'Fator Operacional (Conversão)', value: '1,60 t/m³' },
      { label: 'Disponibilidade', value: 'Linha principal (sob consulta de volume)' }
    ],
    applications: [
      {
        tag: 'Aplicação 01',
        title: 'Bases e Sub-bases de Pavimentação',
        description:
          'Execução de camadas estruturais de suporte para pavimentação urbana, rodoviária e vias internas de loteamentos e distritos industriais.'
      },
      {
        tag: 'Aplicação 02',
        title: 'Pátios Logísticos e Acessos Pesados',
        description:
          'Regularização e revestimento primário compactado para tráfego de caminhões, pátios de manobra, canteiros de obras e estradas vicinais.'
      },
      {
        tag: 'Aplicação 03',
        title: 'Terraplenagem e Infraestrutura',
        description:
          'Reforço de subleito, plataformas industriais, estacionamentos e nivelamento estrutural em obras civis de médio e grande porte.'
      }
    ],
    comparativeSummary: {
      mainParam: 'Graduado misto',
      testIndicators: 'Britas + finos p/ compactação',
      typicalUses: 'Bases, sub-bases, pátios, acessos e rodovias',
      qualityDmc: 'Britas + finos',
      qualityMf: '—',
      qualityShape: '—',
      qualityMetric: 'Composição p/ compactação mecânica',
      qualitySource: 'Especificação operacional BT'
    },
    otherShortSpec: 'Graduado · Pavimentação',
    whatsappConsultText:
      'Olá! Vim pelo site da Brasil Terra e gostaria de consultar disponibilidade e cotação de:\n\n\u00A0\u00A0❖ *Material:* Bica Corrida (BT-04)'
  },
  {
    slug: 'pedra-de-mao',
    index: '05 · BT',
    code: 'BT-05',
    name: 'Pedra de Mão',
    category: 'Fragmento de Rocha Graúdo',
    dropdownSubtitle: 'Rocha graúda · Contenções, gabiões e drenagem',
    shortDesc:
      'Fragmentos densos de rocha com baixa absorção de água para gabiões, muros de arrimo, enrocamentos, fundações ciclópicas e drenagem pesada.',
    heroLead:
      'Fragmentos graúdos de Arenito Arcósio com elevada densidade e baixa absorção hídrica para contenções, gabiões, fundações ciclópicas e drenagem pesada.',
    overviewTitle: 'Robustez física com apenas 0,67% de absorção de água.',
    overviewText:
      'Comercializada em m³, a Pedra de Mão atende obras geotécnicas, hidráulicas e fundações robustas. Recomenda-se confirmar previamente a disponibilidade para pronta retirada e programação de volumes específicos.',
    image: '/assets/images/pedra-de-mao.jpg',
    imageAlt: 'Amostra original de Pedra de Mão — Brasil Terra Mineração',
    isOriginalPhoto: true,
    factor: null,
    apps: ['contencao', 'concreto'],
    cardSpecs: [
      { label: 'Massa Esp.', value: '2,680 g/cm³' },
      { label: 'Absorção', value: '0,67%' }
    ],
    datasheet: [
      { label: 'Categoria', value: 'Fragmento de rocha graúdo' },
      { label: 'Massa Específica Aparente', value: '2,680 g/cm³' },
      { label: 'Absorção de Água', value: '0,67%' },
      { label: 'Resistência ao Choque (Impacto)', value: '4,2% de perda' },
      { label: 'Referência Laboratorial', value: 'Solocap · Pedreira Brasil Terra' }
    ],
    applications: [
      {
        tag: 'Aplicação 01',
        title: 'Contenções, Gabiões e Enrocamentos',
        description:
          'Preenchimento estrutural de gaiolas metálicas (gabiões), muros de arrimo por gravidade, proteção de taludes e margens fluviais.'
      },
      {
        tag: 'Aplicação 02',
        title: 'Fundações e Concreto Ciclópico',
        description:
          'Execução de bases e fundações ciclópicas de grande volume, reduzindo consumo de aglomerante com elevada massa específica.'
      },
      {
        tag: 'Aplicação 03',
        title: 'Drenagem Pesada e Dissipadores',
        description:
          'Dissipadores de energia hidráulica, bacias de contenção, saídas de bueiros rodoviários e drenos profundos de infraestrutura.'
      }
    ],
    comparativeSummary: {
      mainParam: 'Massa esp. 2,680 g/cm³',
      testIndicators: 'Absorção 0,67% · Choque 4,2%',
      typicalUses: 'Gabiões, contenções, fundações ciclópicas, drenagem',
      qualityDmc: 'Rocha graúda',
      qualityMf: '—',
      qualityShape: '—',
      qualityMetric: '2,680 g/cm³ · Abs. 0,67% · Choque 4,2%',
      qualitySource: 'Solocap · Pedreira Brasil Terra'
    },
    otherShortSpec: '2,680 g/cm³ · Contenções e gabiões',
    whatsappConsultText:
      'Olá! Vim pelo site da Brasil Terra e gostaria de consultar disponibilidade e cotação de:\n\n\u00A0\u00A0❖ *Material:* Pedra de Mão (BT-05)'
  }
];

export function getMaterialBySlug(slug: string): MaterialItem | undefined {
  return MATERIALS.find((m) => m.slug === slug);
}

export function findMaterialSlug(raw: string | null | undefined): MaterialItem['slug'] | null {
  const q = (raw || '').trim().toLowerCase();
  if (!q) return null;
  const found = MATERIALS.find(
    (m) => m.slug === q || m.name.toLowerCase() === q
  );
  return found ? found.slug : null;
}
