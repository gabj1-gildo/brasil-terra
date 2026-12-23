import { MATERIAL_FACTORS, formatFactorLabel } from './envFactors';

export interface MaterialSpecRow {
  label: string;
  value: string;
}

export interface MaterialApplication {
  tag: string;
  title: string;
  description: string;
}

export interface MaterialPracticalGuide {
  popularName: string;
  idealFor: string;
  whenPickOther: string;
}

export interface MaterialItem {
  slug: 'po-de-pedra' | 'brita-0' | 'brita-1' | 'bica-corrida' | 'pedra-de-mao';
  index?: string;
  code?: string;
  name: string;
  category: string;
  dropdownSubtitle: string;
  shortDesc: string;
  heroLead: string;
  overviewTitle: string;
  overviewText: string;
  practicalGuide: MaterialPracticalGuide;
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
    name: 'Pó de Pedra',
    category: 'Agregado Miúdo Britado',
    dropdownSubtitle: 'Agregado miúdo · Assentamento, bases e artefatos',
    shortDesc:
      'Fino de britagem com alto equivalente de areia (91,2%) para assentamento de pavers, calçadas, artefatos de cimento, bases e misturas.',
    heroLead:
      'Fino de britagem ultra-limpo (91,2% de pureza mineral, sem barro) para assentar bloquetes/pavers, fabricar blocos, contrapisos e corrigir areia fina em concreto.',
    overviewTitle: 'Regularidade fina e Equivalente de Areia de 91,2%.',
    overviewText:
      'Comercializado em m³, o Pó de Pedra da Brasil Terra destaca-se pela alta limpeza mineral atestada em laudo (muito acima do mínimo de 55% exigido pelo DNIT e superior à areia natural regional), garantindo firmeza e isenção de argilas plásticas.',
    practicalGuide: {
      popularName: 'Areia industrial / Fino de pedra moída (isento de barro)',
      idealFor:
        'Fazer a "cama" de assentamento de bloquetes (pavers), fabricar blocos e pré-moldados, contrapiso seco ("farofa") e misturar (20% a 30%) na areia fina do rio para fortalecer o concreto.',
      whenPickOther:
        'Para reboco fino liso de parede interna prefira areia fina lavada; para drenagem de água ou forrar quintal sem pó, escolha Brita 1 ou Brita 0.'
    },
    image: '/assets/images/po-de-pedra.jpg',
    imageAlt: 'Amostra original de Pó de Pedra — Brasil Terra Mineração',
    isOriginalPhoto: true,
    factor: MATERIAL_FACTORS['po-de-pedra'],
    apps: ['premoldados', 'pavimentacao'],
    cardSpecs: [
      { label: 'Equiv. Areia', value: '91,2%' },
      { label: 'Fator', value: formatFactorLabel(MATERIAL_FACTORS['po-de-pedra']) }
    ],
    datasheet: [
      { label: 'Categoria', value: 'Agregado miúdo britado (< 4,8 mm)' },
      { label: 'Equivalente de Areia (Pureza)', value: '91,2% (DNER-ME 054/97)' },
      { label: 'Enquadramento DNIT', value: 'Aprovado c/ folga (mínimo ≥ 55%)' },
      { label: 'Origem Mineral', value: 'Rebritagem de Arenito Arcósio' },
      { label: 'Unidade de Comercialização', value: 'Metro cúbico (m³)' },
      {
        label: 'Fator Operacional (Conversão)',
        value: formatFactorLabel(MATERIAL_FACTORS['po-de-pedra'])
      },
      { label: 'Referência Laboratorial', value: 'Qualytec Engenharia · Abril/2024' }
    ],
    applications: [
      {
        tag: 'Aplicação 01',
        title: 'Assentamento de Pavers e Calçadas',
        description:
          'Colchão de assentamento (3 a 5 cm) e rejuntamento seco de pisos intertravados, calçadas, pátios e vias urbanas sem recalque.'
      },
      {
        tag: 'Aplicação 02',
        title: 'Fábricas de Blocos e Pré-Moldados',
        description:
          'Matéria-prima limpa e uniforme para produção de blocos de concreto, bloquetes, tubos, meios-fios e artefatos cimentícios.'
      },
      {
        tag: 'Aplicação 03',
        title: 'Correção de Areia Fina e Asfalto',
        description:
          'Mistura com areia fina do Rio São Francisco para otimizar traços de concreto, além de compor CBUQ, PMF e bases estabilizadas.'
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
    otherShortSpec: 'EA 91,2% · Assentamento e blocos',
    whatsappConsultText:
      'Olá! Vim pelo site da Brasil Terra e gostaria de consultar disponibilidade e cotação de:\n\n\u00A0\u00A0❖ *Material:* Pó de Pedra'
  },
  {
    slug: 'brita-0',
    name: 'Brita 0',
    category: 'Agregado Graúdo Fino',
    dropdownSubtitle: 'Agregado graúdo fino · Concretos e pré-moldados',
    shortDesc:
      'Agregado de menor granulometria para concretos finos, contrapisos, blocos, pré-moldados, misturas asfálticas e acabamentos.',
    heroLead:
      'Pedrisco limpo e cúbico (DMC 12,5 mm) ideal para contrapisos, calçadas, canaletas com ferragem densa, lajes pré-moldadas, blocos e concreto bombeado.',
    overviewTitle: 'Alta cubicidade (0,83 DNIT · 1,9 ABNT) e baixíssimo teor de pó.',
    overviewText:
      'Produzida em circuito de rebritagem cônica e peneiramento classificatório, a Brita 0 (Pedrisco) apresenta apenas 0,39% de material pulverulento e 0,08% de torrões, garantindo excelente acabamento e fluidez em concretos de 15 a 30+ MPa.',
    practicalGuide: {
      popularName: 'Pedrisco / Brita fina (pedrinhas de até ~1,2 cm)',
      idealFor:
        'Contrapisos e calçadas (fácil de alisar na régua), vergas, canaletas e pilares finos com muito ferro, capa de laje pré-moldada, jardim e concreto bombeável.',
      whenPickOther:
        'Em colunas, vigas e sapatas maiores, misture ou use Brita 1 para ganhar estrutura; para pátio de caminhão ou estrada que precisa compactar, prefira Bica Corrida.'
    },
    image: '/assets/images/brita-0.jpg',
    imageAlt: 'Amostra original de Brita 0 — Brasil Terra Mineração',
    isOriginalPhoto: true,
    factor: MATERIAL_FACTORS['brita-0'],
    apps: ['concreto', 'premoldados', 'pavimentacao'],
    cardSpecs: [
      { label: 'DMC', value: '12,5 mm' },
      { label: 'Fator', value: formatFactorLabel(MATERIAL_FACTORS['brita-0']) }
    ],
    datasheet: [
      { label: 'Dimensão Máxima Característica (DMC)', value: '12,5 mm' },
      { label: 'Módulo de Finura', value: '6,1 (2024) · 5,47 (2026)' },
      { label: 'Índice de Forma (Paquímetro ABNT)', value: '1,9 (limite NBR 7211 ≤ 3,0)' },
      { label: 'Índice de Forma (Crivos DNIT)', value: '0,83 (mínimo DNIT ≥ 0,50)' },
      { label: 'Massa Específica / Absorção', value: '2,678 g/cm³ · 1,79%' },
      { label: 'Pulverulento / Torrões de Argila', value: '0,39% · 0,08% (limite ≤ 1,0%)' },
      { label: 'Abrasão Los Angeles', value: '38,4% (Graduação C)' },
      {
        label: 'Fator Operacional (Conversão)',
        value: formatFactorLabel(MATERIAL_FACTORS['brita-0'])
      },
      { label: 'Referência Laboratorial', value: 'Qualytec (2024) · Sotec STM 0597/26 (2026)' }
    ],
    applications: [
      {
        tag: 'Aplicação 01',
        title: 'Contrapisos, Calçadas e Peças Delgadas',
        description:
          'Excelente preenchimento em canaletas de blocos, vergas, graute, lajes pré-moldadas, pilares esbeltos com armadura densa e pisos.'
      },
      {
        tag: 'Aplicação 02',
        title: 'Concreto Bombeável e Pré-Moldados',
        description:
          'Compõe traços estruturais bombeados (15 a 30+ MPa junto à Brita 1) e produção industrial de blocos estruturais, pavers e tubos.'
      },
      {
        tag: 'Aplicação 03',
        title: 'Asfalto (CBUQ / Tratamento) e Jardins',
        description:
          'Empregada em misturas betuminosas, regularizações finas, envelopamento de tubulações e acabamento limpo de áreas externas.'
      }
    ],
    comparativeSummary: {
      mainParam: 'DMC 12,5 mm · MF 6,1',
      testIndicators: 'Forma 0,83 / 1,9 · LA 38,4%',
      typicalUses: 'Concretos finos, pré-moldados, contrapisos, asfalto',
      qualityDmc: '12,5 mm',
      qualityMf: '6,1',
      qualityShape: '0,83',
      qualityMetric: 'Abrasão Los Angeles: 38,4%',
      qualitySource: 'Qualytec (2024) · Sotec (2026)'
    },
    otherShortSpec: 'DMC 12,5 mm · Pedrisco p/ concreto fino',
    whatsappConsultText:
      'Olá! Vim pelo site da Brasil Terra e gostaria de consultar disponibilidade e cotação de:\n\n\u00A0\u00A0❖ *Material:* Brita 0'
  },
  {
    slug: 'brita-1',
    name: 'Brita 1',
    category: 'Agregado Graúdo',
    dropdownSubtitle: 'Agregado graúdo · Concreto estrutural e obras civis',
    shortDesc:
      'Agregado principal para concreto estrutural, fundações, elementos construtivos, drenagem e obras civis de médio e grande porte.',
    heroLead:
      'A pedra principal do concreto estrutural (DMC 19,5 mm): alta resistência para pilares, vigas, sapatas, lajes, drenos e cobertura limpa de quintais.',
    overviewTitle: 'Desempenho comprovado em concretos estruturais acima de 35 MPa.',
    overviewText:
      'Com massa específica de 2,704 g/cm³, índice de forma 2,2 (ABNT) / 0,78 (DNIT) e apenas 0,31% de material pulverulento, a Brita 1 da Brasil Terra atende integralmente à ABNT NBR 7211 para obras residenciais, industriais e concreteiras.',
    practicalGuide: {
      popularName: 'Brita padrão de concreto (pedras médias de até ~1,9 cm)',
      idealFor:
        'Bater laje maciça, encher colunas (pilares), vigas, sapatas, blocos de fundação, pisos industriais, trincheiras de drenagem e forrar quintal sem fazer lama.',
      whenPickOther:
        'Em canaletas estreitas, vergas ou contrapiso fino, prefira Brita 0 para não enroscar; para estrada ou pátio de caminhão que precisa compactar, use Bica Corrida.'
    },
    image: '/assets/images/brita-1.jpg',
    imageAlt: 'Amostra original de Brita 1 — Brasil Terra Mineração',
    isOriginalPhoto: true,
    factor: MATERIAL_FACTORS['brita-1'],
    apps: ['concreto', 'pavimentacao', 'contencao'],
    cardSpecs: [
      { label: 'DMC', value: '19,5 mm' },
      { label: 'Fator', value: formatFactorLabel(MATERIAL_FACTORS['brita-1']) }
    ],
    datasheet: [
      { label: 'Dimensão Máxima Característica (DMC)', value: '19,5 mm (19 mm nominal)' },
      { label: 'Módulo de Finura', value: '7,0 (2024) · 6,92 (2026)' },
      { label: 'Índice de Forma (Paquímetro ABNT)', value: '2,2 (limite NBR 7211 ≤ 3,0)' },
      { label: 'Índice de Forma (Crivos DNIT)', value: '0,78 (mínimo DNIT ≥ 0,50)' },
      { label: 'Massa Específica / Absorção', value: '2,704 g/cm³ · 1,69%' },
      { label: 'Pulverulento / Torrões de Argila', value: '0,31% · 0,03% (limite ≤ 1,0%)' },
      { label: 'Abrasão Los Angeles', value: '36,6% (Graduação B)' },
      {
        label: 'Fator Operacional (Conversão)',
        value: formatFactorLabel(MATERIAL_FACTORS['brita-1'])
      },
      { label: 'Referência Laboratorial', value: 'Qualytec (2024) · Sotec STM 0597/26 (2026)' }
    ],
    applications: [
      {
        tag: 'Aplicação 01',
        title: 'Concreto Estrutural e Concreteiras',
        description:
          'Esqueleto resistente para concreto usinado ou virado em betoneira (pilares, vigas, lajes, radier e pisos industriais de 20 a 30+ MPa).'
      },
      {
        tag: 'Aplicação 02',
        title: 'Fundações e Obras de Infraestrutura',
        description:
          'Sapatas, blocos de coroamento, estacas, muros estruturais, pontes e obras civis residenciais, comerciais e públicas.'
      },
      {
        tag: 'Aplicação 03',
        title: 'Drenagem, Sumidouros e Quintais',
        description:
          'Alta permeabilidade sem finos soltos para drenos franceses, valas de infiltração, lastros limpos e cobertura de quintais sem barro.'
      }
    ],
    comparativeSummary: {
      mainParam: 'DMC 19,5 mm · MF 7,0',
      testIndicators: 'Forma 0,78 / 2,2 · LA 36,6%',
      typicalUses: 'Concreto estrutural, fundações, drenagem e quintais',
      qualityDmc: '19,5 mm',
      qualityMf: '7,0',
      qualityShape: '0,78',
      qualityMetric: 'Abrasão Los Angeles: 36,6%',
      qualitySource: 'Qualytec (2024) · Sotec (2026)'
    },
    otherShortSpec: 'DMC 19,5 mm · Concreto estrutural',
    whatsappConsultText:
      'Olá! Vim pelo site da Brasil Terra e gostaria de consultar disponibilidade e cotação de:\n\n\u00A0\u00A0❖ *Material:* Brita 1'
  },
  {
    slug: 'bica-corrida',
    name: 'Bica Corrida',
    category: 'Agregado Graduado Misto',
    dropdownSubtitle: 'Agregado graduado · Bases, sub-bases e pavimentação',
    shortDesc:
      'Composição bem graduada de britas e finos de britagem para elevada compactação mecânica em bases, sub-bases, pátios e rodovias.',
    heroLead:
      'Composição graduada de britas puras e finos de britagem que trava firme sob compactação em bases, estradas, acessos, galpões e pátios pesados.',
    overviewTitle: 'Estabilidade estrutural e fechamento de vazios na compactação.',
    overviewText:
      'Comercializada em m³, a Bica Corrida reúne pedras graúdas, médias e pó de pedra de rocha sã na mesma carga. Quando umedecida e compactada com rolo ou sapo mecânico, forma uma camada sólida que não espalha sob pneus de caminhões.',
    practicalGuide: {
      popularName: 'Brita graduada / Mistura de britas puras com pó para compactar',
      idealFor:
        'Pátios de caminhões e máquinas, entradas de chácaras e fazendas, estradas rurais, bases embaixo de asfalto ou calçamento e aterro firme de galpões.',
      whenPickOther:
        'Não use Bica Corrida para fazer concreto de colunas/lajes (use Brita 1 e Brita 0). Se quiser forrar um quintal residencial sem poeira e sem compactar, use Brita 1.'
    },
    image: '/assets/images/bica-corrida.jpg',
    imageAlt: 'Amostra original de Bica Corrida — Brasil Terra Mineração',
    isOriginalPhoto: true,
    factor: MATERIAL_FACTORS['bica-corrida'],
    apps: ['pavimentacao'],
    cardSpecs: [
      { label: 'Composição', value: 'Britas + Finos' },
      { label: 'Fator', value: formatFactorLabel(MATERIAL_FACTORS['bica-corrida']) }
    ],
    datasheet: [
      { label: 'Categoria', value: 'Agregado graduado misto (brita pura graduada)' },
      { label: 'Composição Física', value: 'Britas graúdas/médias + finos de Arenito Arcósio' },
      { label: 'Comportamento em Obra', value: 'Alto travamento sob compactação mecânica' },
      { label: 'Pureza da Fração Fina', value: 'Isenta de barro plástico (ref. EA 91,2%)' },
      { label: 'Unidade de Comercialização', value: 'Metro cúbico (m³)' },
      {
        label: 'Fator Operacional (Conversão)',
        value: formatFactorLabel(MATERIAL_FACTORS['bica-corrida'])
      },
      { label: 'Margem Prática de Compactação', value: 'Recomendado +20% sobre o volume acabado' }
    ],
    applications: [
      {
        tag: 'Aplicação 01',
        title: 'Bases e Sub-bases de Pavimentação',
        description:
          'Camadas estruturais de suporte para pavimentação asfáltica, pisos intertravados de tráfego pesado, loteamentos e vias urbanas.'
      },
      {
        tag: 'Aplicação 02',
        title: 'Pátios Logísticos e Estradas Rurais',
        description:
          'Revestimento primário firme e estabilização para tráfego de carretas, máquinas agrícolas, acessos de fazendas e pátios de manobra.'
      },
      {
        tag: 'Aplicação 03',
        title: 'Reforço de Subleito e Galpões',
        description:
          'Estabilização de terrenos fracos, preparo de plataformas industriais, estacionamentos comerciais e canteiros de obras.'
      }
    ],
    comparativeSummary: {
      mainParam: 'Graduado misto',
      testIndicators: 'Britas + finos p/ compactação',
      typicalUses: 'Bases, sub-bases, pátios, acessos e estradas',
      qualityDmc: 'Britas + finos',
      qualityMf: '—',
      qualityShape: '—',
      qualityMetric: 'Composição p/ compactação mecânica',
      qualitySource: 'Especificação operacional BT'
    },
    otherShortSpec: 'Britas + finos · Pátios e estradas',
    whatsappConsultText:
      'Olá! Vim pelo site da Brasil Terra e gostaria de consultar disponibilidade e cotação de:\n\n\u00A0\u00A0❖ *Material:* Bica Corrida'
  },
  {
    slug: 'pedra-de-mao',
    name: 'Pedra de Mão',
    category: 'Fragmento de Rocha Graúdo',
    dropdownSubtitle: 'Rocha graúda · Contenções, gabiões e drenagem',
    shortDesc:
      'Fragmentos densos de rocha com baixa absorção de água para gabiões, muros de arrimo, enrocamentos, fundações ciclópicas e drenagem pesada.',
    heroLead:
      'Blocos densos de Arenito Arcósio (2,680 g/cm³ e apenas 0,67% de absorção de água) para gabiões, muros de arrimo, alicerces ciclópicos e drenagem pesada.',
    overviewTitle: 'Alta densidade (2,680 g/cm³) com apenas 0,67% de absorção hídrica.',
    overviewText:
      'Extraída de bancadas sãs de Arenito Arcósio, a Pedra de Mão entrega elevado peso próprio por m³ e excelente resistência ao impacto (perda ao choque de apenas 4,2%), ideal para obras geotécnicas, hidráulicas e fundações pesadas.',
    practicalGuide: {
      popularName: 'Rachão / Pedra bruta graúda para gabião e alicerce',
      idealFor:
        'Preencher gaiolas de arame (gabiões), levantar muros de arrimo pesados, fazer alicerce/concreto ciclópico (economizando concreto em valas largas) e proteger margens e saídas de bueiros.',
      whenPickOther:
        'Para concreto armado comum com ferragem (pilares, vigas e lajes), utilize Brita 1 e Brita 0.'
    },
    image: '/assets/images/pedra-de-mao.jpg',
    imageAlt: 'Amostra original de Pedra de Mão — Brasil Terra Mineração',
    isOriginalPhoto: true,
    factor: MATERIAL_FACTORS['pedra-de-mao'],
    apps: ['contencao', 'concreto'],
    cardSpecs: [
      { label: 'Massa Esp.', value: '2,680 g/cm³' },
      { label: 'Absorção', value: '0,67%' }
    ],
    datasheet: [
      { label: 'Categoria', value: 'Fragmento de rocha graúdo (Arenito Arcósio)' },
      { label: 'Massa Específica Aparente', value: '2,680 g/cm³ (mín. usual ≥ 2,40 g/cm³)' },
      { label: 'Absorção de Água', value: '0,67% (rocha sã < 1,0%)' },
      { label: 'Resistência ao Choque (Impacto)', value: '4,2% de perda (ABNT NBR 8938)' },
      { label: 'Unidade de Comercialização', value: 'Metro cúbico (m³)' },
      {
        label: 'Fator Operacional (Conversão)',
        value: formatFactorLabel(MATERIAL_FACTORS['pedra-de-mao'])
      },
      { label: 'Referência Laboratorial', value: 'Solocap Geotecnologia · Pedreira Brasil Terra' }
    ],
    applications: [
      {
        tag: 'Aplicação 01',
        title: 'Contenções, Gabiões e Enrocamentos',
        description:
          'Preenchimento estrutural de gaiolas metálicas (gabiões), muros de arrimo por gravidade, contenção de encostas e proteção de margens.'
      },
      {
        tag: 'Aplicação 02',
        title: 'Fundações e Concreto Ciclópico',
        description:
          'Execução de sapatas corridas, blocos de ancoragem e fundações ciclópicas (até 30% de pedra limpa), reduzindo consumo de cimento.'
      },
      {
        tag: 'Aplicação 03',
        title: 'Drenagem Pesada e Dissipadores',
        description:
          'Dissipadores de energia hidráulica, saídas de bueiros rodoviários, passagens molhadas rurais e drenos profundos.'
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
    otherShortSpec: '2,680 g/cm³ · Gabiões e contenções',
    whatsappConsultText:
      'Olá! Vim pelo site da Brasil Terra e gostaria de consultar disponibilidade e cotação de:\n\n\u00A0\u00A0❖ *Material:* Pedra de Mão'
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
