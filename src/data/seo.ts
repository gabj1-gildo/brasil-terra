import { MATERIAL_FACTORS } from './envFactors';
import { COMPANY, MATERIALS, MaterialItem, formatPtNumber } from './materials';

function joinPtList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`;
}

function buildFactorFaqSummary(): string {
  const withFactor = MATERIALS.filter((m): m is MaterialItem & { factor: number } => m.factor !== null);
  const withoutFactor = MATERIALS.filter((m) => m.factor === null);

  const clauses = withFactor.map(
    (m) => `1 m³ de ${m.name} equivale a ${formatPtNumber(m.factor)} tonelada${m.factor === 1 ? '' : 's'}`
  );
  const base =
    clauses.length > 0
      ? `Pelos fatores operacionais de massa unitária solta utilizados na Brasil Terra Mineração: ${clauses.join('; ')}.`
      : 'Os fatores operacionais de massa unitária solta da Brasil Terra Mineração são informados sob consulta comercial.';

  if (withoutFactor.length === 0) return base;
  const names = joinPtList(withoutFactor.map((m) => m.name));
  return `${base} Para ${names}, a conversão é tratada sob consulta comercial.`;
}

function buildTonToM3Example(): string {
  const b1 = MATERIAL_FACTORS['brita-1'] ?? 1.43;
  const bc = MATERIAL_FACTORS['bica-corrida'] ?? 1.6;
  return `Para converter toneladas em metros cúbicos, divide-se o peso em toneladas pelo fator operacional (t/m³) do material. Por exemplo, 10 toneladas de Brita 1 (fator ${formatPtNumber(b1)} t/m³) equivalem a aproximadamente ${formatPtNumber(10 / b1)} m³, e 10 toneladas de Bica Corrida (fator ${formatPtNumber(bc)} t/m³) equivalem a ${formatPtNumber(10 / bc)} m³.`;
}

export function buildFactorsInlineList(unit = 't/m³'): string {
  const items = MATERIALS.filter(
    (m): m is MaterialItem & { factor: number } => m.factor !== null
  ).map((m) => `${m.name} (${formatPtNumber(m.factor)} ${unit})`);
  return joinPtList(items);
}

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) return envUrl.replace(/\/+$/, '');
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  return 'https://brasilterra.vercel.app';
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const CATALOG_FAQS: FaqEntry[] = [
  {
    question: 'Onde comprar brita, pó de pedra e agregados minerais em Pirapora/MG?',
    answer:
      'A Brasil Terra Mineração realiza extração própria de Arenito Arcósio e fornece Pó de Pedra, Brita 0, Brita 1, Bica Corrida e Pedra de Mão diretamente na Rodovia BR 496, Km 4,5 Margem Esquerda, em Pirapora/MG, atendendo obras em Pirapora e região (Norte de Minas Gerais). O atendimento comercial é direto pelo WhatsApp (38) 99738-1090.'
  },
  {
    question: 'Qual a diferença entre Brita 0 e Brita 1 na construção civil?',
    answer:
      'A Brita 0 possui Dimensão Máxima Característica (DMC) de 12,5 mm e módulo de finura 6,1, sendo indicada para concretos finos, contrapisos, blocos, pré-moldados e misturas asfálticas. Já a Brita 1 possui DMC de 19,5 mm e módulo de finura 7,0, sendo o agregado graúdo padrão para concreto estrutural (pilares, vigas, lajes, fundações) e obras civis de médio e grande porte.'
  },
  {
    question: 'Os agregados da Brasil Terra possuem ensaios laboratoriais documentados?',
    answer:
      'Sim. Os agregados contam com ensaios laboratoriais realizados pela Qualytec Engenharia (abril/2024) e Solocap, seguindo metodologias de referência ABNT, DNIT e DNER — incluindo Equivalente de Areia de 91,2% no Pó de Pedra, Abrasão Los Angeles de 38,4% na Brita 0 e 36,6% na Brita 1, e Massa Específica Aparente de 2,680 g/cm³ com 0,67% de absorção na Pedra de Mão.'
  },
  {
    question: 'Vocês fornecem cascalho, pedra britada e brita em Pirapora e região?',
    answer:
      'Sim. Para quem busca cascalho, pedra britada, pedrisco ou brita em Pirapora/MG, fornecemos a linha completa direto da pedreira: Bica Corrida (muito utilizada em bases, pátios, acessos e cascalhamento de estradas), Brita 0 (pedrisco), Brita 1, Pó de Pedra e Pedra de Mão, com atendimento para Pirapora, Buritizeiro, Várzea da Palma, Lassance e Norte de Minas.'
  },
  {
    question: 'Como funciona a comercialização e o orçamento de materiais?',
    answer:
      'Todos os agregados da linha principal são comercializados em metros cúbicos (m³), sob consulta comercial. É possível montar um orçamento único com vários materiais pelo formulário online em /contato ou consultar disponibilidade e volumes diretamente pelo WhatsApp (38) 99738-1090.'
  }
];

export const CALCULATOR_FAQS: FaqEntry[] = [
  {
    question: 'Quanto pesa 1 m³ de Pó de Pedra, Brita 0, Brita 1 e Bica Corrida?',
    answer: buildFactorFaqSummary()
  },
  {
    question: 'Como converter toneladas de brita para metros cúbicos (m³)?',
    answer: buildTonToM3Example()
  },
  {
    question: 'Por que o peso por m³ pode variar na prática da obra?',
    answer:
      'O cálculo em t/m³ utiliza a massa unitária solta operacional do agregado britado. Na prática, o peso real pode apresentar pequenas variações conforme o teor de umidade, o grau de compactação no carregamento e a conferência operacional na expedição.'
  }
];

export function buildLocalBusinessSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteUrl}/#organization`,
    name: COMPANY.name,
    url: siteUrl,
    logo: `${siteUrl}/assets/logo.png`,
    image: `${siteUrl}/assets/images/hero-infrastructure.jpg`,
    description:
      'Extração própria de Arenito Arcósio, britagem em múltiplos estágios e fornecimento de brita, cascalho e agregados minerais (Pó de Pedra, Brita 0, Brita 1, Bica Corrida e Pedra de Mão) em Pirapora/MG e Norte de Minas Gerais.',
    telephone: '+55-38-99738-1090',
    email: COMPANY.email,
    hasMap: COMPANY.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rodovia BR 496 - Km 4,5 Margem Esquerda',
      addressLocality: 'Pirapora',
      addressRegion: 'MG',
      postalCode: '39270-000',
      addressCountry: 'BR'
    },
    areaServed: [
      { '@type': 'City', name: 'Pirapora' },
      { '@type': 'City', name: 'Buritizeiro' },
      { '@type': 'City', name: 'Várzea da Palma' },
      { '@type': 'City', name: 'Lassance' },
      { '@type': 'AdministrativeArea', name: 'Norte de Minas Gerais' }
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+55-38-99738-1090',
      contactType: 'sales',
      areaServed: 'BR',
      availableLanguage: ['Portuguese']
    },
    knowsAbout: [
      'Agregados minerais',
      'Arenito Arcósio',
      'Brita em Pirapora',
      'Pó de Pedra',
      'Brita 0',
      'Brita 0 Pirapora',
      'Pedrisco',
      'Brita 1',
      'Brita 1 Pirapora',
      'Bica Corrida',
      'Cascalho',
      'Cascalho Pirapora',
      'Pedra britada',
      'Pedra de Mão',
      'Britagem e classificação granulométrica'
    ]
  };
}

export function buildProductSchema(mat: MaterialItem) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${mat.name} — ${COMPANY.name}`,
    sku: mat.slug,
    category: mat.category,
    description: `${mat.heroLead} ${mat.overviewText}`,
    image: `${siteUrl}${mat.image}`,
    url: `${siteUrl}/materiais/${mat.slug}`,
    brand: {
      '@type': 'Brand',
      name: COMPANY.name
    },
    manufacturer: {
      '@id': `${siteUrl}/#organization`
    },
    additionalProperty: mat.datasheet.map((row) => ({
      '@type': 'PropertyValue',
      name: row.label,
      value: row.value
    })),
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'BRL',
      url: `${siteUrl}/contato?material=${mat.slug}#cotacao`,
      seller: {
        '@id': `${siteUrl}/#organization`
      }
    }
  };
}

export function buildCalculatorSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Calculadora m³ ↔ Toneladas de Agregados Minerais — Brasil Terra Mineração',
    url: `${siteUrl}/calculadora`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    inLanguage: 'pt-BR',
    description: `Conversor online gratuito de metros cúbicos (m³) para toneladas (t) e vice-versa para ${buildFactorsInlineList('t/m³')}.`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL'
    },
    provider: {
      '@id': `${siteUrl}/#organization`
    }
  };
}

export function buildFaqSchema(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

export function buildItemListSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Linha Principal de Agregados Minerais — Brasil Terra Mineração',
    itemListElement: MATERIALS.map((mat, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: mat.name,
      description: mat.factor
        ? `${mat.shortDesc} Fator operacional: ${formatPtNumber(mat.factor)} t/m³.`
        : mat.shortDesc,
      url: `${siteUrl}/materiais/${mat.slug}`
    }))
  };
}
