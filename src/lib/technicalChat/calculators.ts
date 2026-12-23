import { MATERIAL_FACTORS, formatFactorLabel } from '@/data/envFactors';
import { MATERIALS, MaterialItem, buildWhatsAppUrl, formatPtNumber } from '@/data/materials';
import { AnalyzedQuery, CanonicalMaterialEntity, ChatResponsePayload } from './types';

interface ConcreteMixReference {
  fck: 15 | 20 | 25 | 30;
  code: string;
  ac: number;
  mortarPct: string;
  slump: string;
  cementKg: number;
  sandKg: number;
  brita0Kg: number;
  brita1Kg: number;
  waterL: number;
  perBag50Kg: {
    sandKg: number;
    brita0Kg: number;
    brita1Kg: number;
    waterL: number;
  };
  padiola40x40Cm: {
    sandCm: number;
    brita0Cm: number;
    brita1Cm: number;
  };
  unitRatioWeight: string;
  strengthsMpa: {
    d3: number;
    d7: number;
    d14: number;
    d28: number;
  };
  structuralNote: string;
}

export const CONCRETE_MIXES: Record<15 | 20 | 25 | 30, ConcreteMixReference> = {
  15: {
    fck: 15,
    code: 'TRA 06',
    ac: 0.81,
    mortarPct: '54,9%',
    slump: '110 ± 30 mm',
    cementKg: 278,
    sandKg: 870,
    brita0Kg: 420,
    brita1Kg: 524,
    waterL: 226,
    perBag50Kg: { sandKg: 156.5, brita0Kg: 75.5, brita1Kg: 94.2, waterL: 40.6 },
    padiola40x40Cm: { sandCm: 68, brita0Cm: 34, brita1Cm: 43 },
    unitRatioWeight: '1 : 3,13 : 1,51 : 1,89 : 0,81',
    strengthsMpa: { d3: 7.64, d7: 10.88, d14: 14.61, d28: 18.14 },
    structuralNote:
      'Importante: esta receita de 15 MPa é um concreto mais simples e deve ser usada APENAS onde NÃO vai armação de ferro (como contrapisos grossos e forração de fundo de vala). Para colunas, vigas e lajes com ferro, use a receita de 25 MPa.'
  },
  20: {
    fck: 20,
    code: 'TRA 07',
    ac: 0.7,
    mortarPct: '52,9%',
    slump: '110 ± 30 mm',
    cementKg: 312,
    sandKg: 808,
    brita0Kg: 446,
    brita1Kg: 552,
    waterL: 219,
    perBag50Kg: { sandKg: 129.5, brita0Kg: 71.5, brita1Kg: 88.5, waterL: 35.1 },
    padiola40x40Cm: { sandCm: 56, brita0Cm: 33, brita1Cm: 41 },
    unitRatioWeight: '1 : 2,59 : 1,43 : 1,77 : 0,70',
    strengthsMpa: { d3: 10.06, d7: 14.58, d14: 16.96, d28: 27.12 },
    structuralNote:
      'Dica de segurança: embora este traço tenha atingido 27,12 MPa nos testes, para estruturas com ferragem (colunas, vigas e lajes) a norma ABNT NBR 6118 pede um concreto mais fechado com menos água (a/c ≤ 0,65) — por isso recomendamos usar a receita de 25 MPa.'
  },
  25: {
    fck: 25,
    code: 'TRA 08',
    ac: 0.63,
    mortarPct: '51,4%',
    slump: '110 ± 30 mm',
    cementKg: 330,
    sandKg: 774,
    brita0Kg: 456,
    brita1Kg: 588,
    waterL: 209,
    perBag50Kg: { sandKg: 117.3, brita0Kg: 69.1, brita1Kg: 89.1, waterL: 31.7 },
    padiola40x40Cm: { sandCm: 51, brita0Cm: 31, brita1Cm: 41 },
    unitRatioWeight: '1 : 2,35 : 1,38 : 1,78 : 0,63',
    strengthsMpa: { d3: 14.92, d7: 17.85, d14: 26.14, d28: 32.66 },
    structuralNote:
      'Receita aprovada para estruturas com ferragem (colunas, vigas, lajes, sapatas e radier — ABNT NBR 6118), alcançando resistência real de 32,66 MPa aos 28 dias.'
  },
  30: {
    fck: 30,
    code: 'TRA 09',
    ac: 0.58,
    mortarPct: '51,4%',
    slump: '110 ± 30 mm',
    cementKg: 350,
    sandKg: 764,
    brita0Kg: 460,
    brita1Kg: 594,
    waterL: 202,
    perBag50Kg: { sandKg: 109.1, brita0Kg: 65.7, brita1Kg: 84.9, waterL: 28.9 },
    padiola40x40Cm: { sandCm: 48, brita0Cm: 30, brita1Cm: 39 },
    unitRatioWeight: '1 : 2,18 : 1,31 : 1,70 : 0,58',
    strengthsMpa: { d3: 16.81, d7: 21.92, d14: 28.4, d28: 35.4 },
    structuralNote:
      'Concreto de alta resistência indicado para estruturas exigentes, pisos de galpão pesado, piscinas e reservatórios (ABNT NBR 6118 CAA I e II), atingindo 35,40 MPa na carta operacional (e até 38,8 MPa nos testes).'
  }
};

/**
 * 0) Calculadora inteligente por área (m²) × espessura (cm) para lajes, contrapisos, calçadas e bases/pátios.
 */
export function tryResolveAreaThicknessCalculation(
  query: AnalyzedQuery
): ChatResponsePayload | null {
  const { normalized } = query;

  const areaMatch =
    normalized.match(/\b(\d+(?:\.\d+)?)\s*(?:m2|m\^2|metros?\s+quadrados?)\b/) ||
    normalized.match(/\b(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*m?\b/);

  const thickCmMatch = normalized.match(/\b(\d+(?:\.\d+)?)\s*cm\b/);

  if (!areaMatch || !thickCmMatch) return null;

  const areaM2 =
    areaMatch[2] !== undefined
      ? Number(areaMatch[1]) * Number(areaMatch[2])
      : Number(areaMatch[1]);
  const thickCm = Number(thickCmMatch[1]);

  if (!Number.isFinite(areaM2) || !Number.isFinite(thickCm) || areaM2 <= 0 || thickCm <= 0 || areaM2 > 500_000 || thickCm > 200) {
    return null;
  }

  const geometricM3 = areaM2 * (thickCm / 100);

  // Caso A: Base / Pátio / Estrada / Paver / Canteiro (agregado solto/compactado, não concreto)
  const isLooseOrCompactedLayer =
    /\b(bica|cascalho|estrada|patio|estacionamento|pavers?|bloquetes?|assentamento|jardim|canteiro|forracao|po\s+de\s+pedra)\b/.test(
      normalized
    );

  if (isLooseOrCompactedLayer) {
    const isPaverOrPo = /\b(pavers?|bloquetes?|assentamento|po\s+de\s+pedra)\b/.test(normalized);
    const isGarden = /\b(jardim|canteiro|forracao|paisagismo)\b/.test(normalized);
    const slug = isPaverOrPo ? 'po-de-pedra' : isGarden ? 'brita-0' : 'bica-corrida';
    const mat = MATERIALS.find((m) => m.slug === slug) ?? MATERIALS[3];
    const compactionFactor = isGarden ? 1.05 : 1.2; // +20% empolamento/compactação típica em base
    const orderM3 = geometricM3 * compactionFactor;
    const factor = mat.factor;
    const orderTon = factor ? orderM3 * factor : null;

    return {
      id: `calc-area-layer-${areaM2}-${thickCm}`,
      title: '',
      answerParagraphs: [
        `Para cobrir **${formatPtNumber(areaM2)} m²** com **${formatPtNumber(thickCm, 0)} cm** de altura, o espaço puro dá **${formatPtNumber(geometricM3)} m³**.`,
        isGarden
          ? `Com uma pequena sobra de 5% para espalhar bem a **${mat.name}**, o ideal é pedir cerca de **${formatPtNumber(orderM3)} m³**${orderTon ? ` (que pesam aproximadamente **${formatPtNumber(orderTon)} toneladas**)` : ''}.`
          : `Como o material diminui um pouco de altura quando é socado/compactado no chão (+20% de margem), recomendamos pedir cerca de **${formatPtNumber(orderM3)} m³ de ${mat.name}**${orderTon ? ` (aproximadamente **${formatPtNumber(orderTon)} toneladas**)` : ''}.`
      ],
      highlights: [
        { label: 'Volume Geométrico', value: `${formatPtNumber(geometricM3)} m³` },
        { label: 'Volume c/ Compactação', value: `${formatPtNumber(orderM3)} m³` },
        { label: 'Peso Estimado', value: orderTon ? `${formatPtNumber(orderTon)} t` : 'Sob consulta' }
      ],
      followUpQuestions: [
        `Quais as especificações de laudo de ${mat.name}?`,
        'Onde fica a pedreira e quais cidades vocês atendem?'
      ],
      actions: [
        {
          label: `Cotar ${formatPtNumber(orderM3)} m³ de ${mat.name} no WhatsApp`,
          href: buildWhatsAppUrl(
            `Olá! Calculei no Chat Técnico (${formatPtNumber(areaM2)} m² × ${formatPtNumber(thickCm, 0)} cm) e gostaria de cotar ~${formatPtNumber(orderM3)} m³ de ${mat.name}.`
          ),
          variant: 'whatsapp',
          external: true
        }
      ],
      confidence: 'exact-calculator'
    };
  }

  // Caso B: Concretagem (Contrapiso, Calçada, Laje, Piso Industrial, Radier)
  const isContrapiso = /\b(contrapiso|contra\s+piso|lastro|magro)\b/.test(normalized);
  const isIndustrial = /\b(industrial|galpao|posto|30\s*mpa)\b/.test(normalized);
  const targetFck: 15 | 25 | 30 = isContrapiso ? 15 : isIndustrial ? 30 : 25;
  const mix = CONCRETE_MIXES[targetFck];
  const concreteM3 = geometricM3 * 1.05; // +5% perda prática de concretagem

  const factorB0 = MATERIAL_FACTORS['brita-0'] ?? 1.44;
  const factorB1 = MATERIAL_FACTORS['brita-1'] ?? 1.43;

  const totalCementKg = mix.cementKg * concreteM3;
  const totalBags = totalCementKg / 50;

  // Se espessura <= 6 cm (contrapiso fino / capeamento), sugere usar 100% Brita 0 na fração graúda
  if (thickCm <= 6) {
    const totalCoarseKg = (mix.brita0Kg + mix.brita1Kg) * concreteM3;
    const orderB0M3 = totalCoarseKg / 1000 / factorB0;

    return {
      id: `calc-area-thin-concrete-${areaM2}-${thickCm}`,
      title: '',
      answerParagraphs: [
        `Para concretar **${formatPtNumber(areaM2)} m²** com **${formatPtNumber(thickCm, 0)} cm** de altura, você vai precisar de **${formatPtNumber(geometricM3)} m³** de concreto (**${formatPtNumber(concreteM3)} m³** já contando 5% de sobra de segurança).`,
        `Como a camada é mais fina (**${formatPtNumber(thickCm, 0)} cm**), o melhor é usar só a **Brita 0 (Pedrisco — DMC 12,5 mm)** para ficar fácil de nivelar na régua. Você vai gastar cerca de **${formatPtNumber(orderB0M3)} m³ de Brita 0** (~${formatPtNumber(totalCoarseKg, 0)} kg) e **${formatPtNumber(totalBags, 1)} sacos de cimento de 50 kg**.`
      ],
      highlights: [
        { label: 'Volume Concreto (+5%)', value: `${formatPtNumber(concreteM3)} m³` },
        { label: 'Brita 0 Recomendada', value: `~${formatPtNumber(orderB0M3)} m³` },
        { label: 'Cimento (Sacos 50 kg)', value: `~${formatPtNumber(totalBags, 1)} sc` }
      ],
      followUpQuestions: [
        `Qual o traço para concreto fck ${targetFck} MPa?`,
        'Quanto pesa 1 m³ de Brita 0?'
      ],
      actions: [
        {
          label: `Cotar ~${formatPtNumber(orderB0M3)} m³ de Brita 0 no WhatsApp`,
          href: buildWhatsAppUrl(
            `Olá! Calculei no Chat Técnico (${formatPtNumber(areaM2)} m² × ${formatPtNumber(thickCm, 0)} cm) e gostaria de cotar ~${formatPtNumber(orderB0M3)} m³ de Brita 0.`
          ),
          variant: 'whatsapp',
          external: true
        }
      ],
      confidence: 'exact-calculator'
    };
  }

  const orderB0M3 = (mix.brita0Kg * concreteM3) / 1000 / factorB0;
  const orderB1M3 = (mix.brita1Kg * concreteM3) / 1000 / factorB1;

  return {
    id: `calc-area-struct-concrete-${areaM2}-${thickCm}`,
    title: '',
    answerParagraphs: [
      `Para concretar **${formatPtNumber(areaM2)} m²** com **${formatPtNumber(thickCm, 0)} cm** de altura, são **${formatPtNumber(geometricM3)} m³** de concreto (**${formatPtNumber(concreteM3)} m³** já com 5% de margem para não faltar).`,
      `Pela nossa receita de concreto **${targetFck} MPa (${mix.code})**, você vai precisar de aproximadamente: **${formatPtNumber(orderB0M3)} m³ de Brita 0**, **${formatPtNumber(orderB1M3)} m³ de Brita 1**, **${formatPtNumber(mix.sandKg * concreteM3, 0)} kg de areia** e **${formatPtNumber(totalBags, 1)} sacos de cimento (50 kg)**.`
    ],
    highlights: [
      { label: 'Volume Concreto (+5%)', value: `${formatPtNumber(concreteM3)} m³` },
      { label: 'Brita 0 + Brita 1', value: `${formatPtNumber(orderB0M3)} + ${formatPtNumber(orderB1M3)} m³` },
      { label: 'Cimento (50 kg)', value: `~${formatPtNumber(totalBags, 1)} sacos` }
    ],
    followUpQuestions: [
      `Qual o traço para concreto fck ${targetFck} MPa?`,
      'Qual a diferença entre Brita 0 e Brita 1?'
    ],
    actions: [
      {
        label: 'Cotar Brita 0 e Brita 1 no WhatsApp',
        href: buildWhatsAppUrl(
          `Olá! Calculei no Chat Técnico (${formatPtNumber(areaM2)} m² × ${formatPtNumber(thickCm, 0)} cm = ${formatPtNumber(concreteM3)} m³ fck ${targetFck} MPa) e gostaria de cotar:\n• Brita 0: ~${formatPtNumber(orderB0M3)} m³\n• Brita 1: ~${formatPtNumber(orderB1M3)} m³`
        ),
        variant: 'whatsapp',
        external: true
      }
    ],
    confidence: 'exact-calculator'
  };
}

/**
 * 1) Calculadora dinâmica de traço e consumo de concreto (fck 15, 20, 25 e 30 MPa).
 */
export function tryResolveConcreteCalculation(query: AnalyzedQuery): ChatResponsePayload | null {
  const { normalized, topics } = query;
  const hasConcreteContext =
    topics.includes('concreto-tracos') ||
    /\b(fck|mpa|tracos?|betoneira|padiolas?|sacos?\s+de\s+cimento)\b/.test(normalized);

  if (!hasConcreteContext) return null;

  // Extrair classe fck explícita (15, 20, 25 ou 30 MPa)
  const fckMatch =
    normalized.match(/\bfck\s*(15|20|25|30)\b/) ||
    normalized.match(/\b(15|20|25|30)\s*mpa\b/) ||
    normalized.match(/\bconcreto\s+(?:de\s+)?(15|20|25|30)\b/) ||
    normalized.match(/\btraco\s+(?:de\s+|para\s+)?(15|20|25|30)\b/);

  // Extrair volume de concreto em m3 (ex.: "4 m3 de concreto 25 mpa" ou "para 6.5 m3")
  const volMatch = normalized.match(/\b(\d+(?:\.\d+)?)\s*m3\b/);
  const volumeM3 = volMatch ? Number(volMatch[1]) : null;

  // Extrair quantidade de sacos de cimento (ex.: "para 5 sacos de cimento")
  const bagMatch = normalized.match(/\b(\d+(?:\.\d+)?)\s*sacos?\b/);
  const bagCount = bagMatch ? Number(bagMatch[1]) : null;

  // Só aciona calculadora específica se houver fck explícito OU volume/sacos explícitos de concreto/traço
  const hasExplicitCalcTrigger =
    Boolean(fckMatch) ||
    ((volumeM3 !== null || bagCount !== null) &&
      /\b(tracos?|dosage|cimento|betoneira|padiola|concreto)\b/.test(normalized));

  if (!hasExplicitCalcTrigger) return null;

  const targetFck = fckMatch ? (Number(fckMatch[1]) as 15 | 20 | 25 | 30) : 25;
  const mix = CONCRETE_MIXES[targetFck];
  const factorB0 = MATERIAL_FACTORS['brita-0'] ?? 1.44;
  const factorB1 = MATERIAL_FACTORS['brita-1'] ?? 1.43;

  // Modo A: Escalonamento por número de sacos de 50 kg
  if (bagCount !== null && bagCount > 0 && bagCount <= 5000 && volumeM3 === null) {
    const totalCementKg = bagCount * 50;
    const totalSandKg = bagCount * mix.perBag50Kg.sandKg;
    const totalB0Kg = bagCount * mix.perBag50Kg.brita0Kg;
    const totalB1Kg = bagCount * mix.perBag50Kg.brita1Kg;
    const totalWaterL = bagCount * mix.perBag50Kg.waterL;
    const yieldM3 = totalCementKg / mix.cementKg;

    const orderB0M3 = totalB0Kg / 1000 / factorB0;
    const orderB1M3 = totalB1Kg / 1000 / factorB1;

    return {
      id: `calc-concrete-bags-${targetFck}-${bagCount}`,
      title: `Dosagem Referencial p/ ${formatPtNumber(bagCount, bagCount % 1 === 0 ? 0 : 1)} saco(s) de 50 kg — Concreto fck ${targetFck} MPa`,
      answerParagraphs: [
        `Com base na Carta Traço **${mix.code} (fck ${targetFck} MPa)** desenvolvida pela **Sotec Minas (STM 0597/26)** com Brita 0 e Brita 1 da pedreira de Pirapora/MG e cimento **CP III 32 RS**, **${formatPtNumber(bagCount, bagCount % 1 === 0 ? 0 : 1)} saco(s) de 50 kg** rendem aproximadamente **${formatPtNumber(yieldM3)} m³** de concreto (slump **${mix.slump}**, relação **a/c = ${formatPtNumber(mix.ac)}**).`,
        `Para dosagem em betoneira por **1 saco de 50 kg**, utilize **${formatPtNumber(mix.perBag50Kg.sandKg, 1)} kg de Areia**, **${formatPtNumber(mix.perBag50Kg.brita0Kg, 1)} kg de Brita 0**, **${formatPtNumber(mix.perBag50Kg.brita1Kg, 1)} kg de Brita 1** e **${formatPtNumber(mix.perBag50Kg.waterL, 1)} L de Água** (ou padiolas de base **40×40 cm** nas alturas abaixo).`
      ],
      highlights: [
        { label: 'Traço Unitário (Peso)', value: mix.unitRatioWeight },
        { label: 'Ruptura 28 dias (Laudo)', value: `${formatPtNumber(mix.strengthsMpa.d28)} MPa` },
        { label: 'Rendimento Estimado', value: `${formatPtNumber(yieldM3)} m³` }
      ],
      table: {
        caption: `Consumo acumulado para ${formatPtNumber(bagCount, bagCount % 1 === 0 ? 0 : 1)} saco(s) de 50 kg e referência unitária (STM 0597/26)`,
        headers: ['Insumo', 'Por 1 Saco (50 kg)', 'Padiola 40×40 cm', `Total (${formatPtNumber(bagCount, bagCount % 1 === 0 ? 0 : 1)} sacos)`],
        rows: [
          ['Cimento CP III 32 RS', '50,0 kg', '1 saco fechado', `${formatPtNumber(totalCementKg, 0)} kg`],
          ['Areia Natural', `${formatPtNumber(mix.perBag50Kg.sandKg, 1)} kg`, `Altura: ${mix.padiola40x40Cm.sandCm} cm`, `${formatPtNumber(totalSandKg, 1)} kg`],
          [
            'Brita 0',
            `${formatPtNumber(mix.perBag50Kg.brita0Kg, 1)} kg`,
            `Altura: ${mix.padiola40x40Cm.brita0Cm} cm`,
            `${formatPtNumber(totalB0Kg, 1)} kg (~${formatPtNumber(orderB0M3)} m³)`
          ],
          [
            'Brita 1',
            `${formatPtNumber(mix.perBag50Kg.brita1Kg, 1)} kg`,
            `Altura: ${mix.padiola40x40Cm.brita1Cm} cm`,
            `${formatPtNumber(totalB1Kg, 1)} kg (~${formatPtNumber(orderB1M3)} m³)`
          ],
          ['Água Total', `${formatPtNumber(mix.perBag50Kg.waterL, 1)} L`, 'Corrigir umidade da areia', `${formatPtNumber(totalWaterL, 1)} L`]
        ]
      },
      technicalNote: `${mix.structuralNote} Os valores acima são referências de dosagem laboratorial; valide sempre o traço com o engenheiro responsável conforme o cimento e a umidade dos agregados na obra.`,
      sources: [
        {
          study: 'Sotec Minas · Rel. STM 0597/26 (Fev/2026)',
          norm: 'ABNT NBR 7211:2022 · NBR 12655 · NBR 5739:2018'
        }
      ],
      followUpQuestions: [
        'Ver comparativo de todos os traços de 15 a 30 MPa',
        'Como o Pó de Pedra ajuda a corrigir a areia fina da região?',
        'Quais os parâmetros da Brita 0 e Brita 1 na NBR 7211?'
      ],
      actions: [
        {
          label: 'Cotar Brita 0 e Brita 1 no WhatsApp',
          href: buildWhatsAppUrl(
            `Olá! Consultei o Assistente Técnico (traço fck ${targetFck} MPa p/ ${formatPtNumber(bagCount, 0)} sacos) e gostaria de cotar Brita 0 (~${formatPtNumber(orderB0M3)} m³) e Brita 1 (~${formatPtNumber(orderB1M3)} m³).`
          ),
          variant: 'whatsapp',
          external: true
        },
        { label: 'Abrir Calculadora m³ ↔ t', href: '/calculadora', variant: 'outline' }
      ],
      confidence: 'exact-calculator'
    };
  }

  // Modo B: Por 1 m³ (padrão) ou escalado para X m³ de concreto
  const mult = volumeM3 !== null && volumeM3 > 0 && volumeM3 <= 10000 ? volumeM3 : 1;
  const isScaled = mult !== 1;

  const totalCementKg = mix.cementKg * mult;
  const totalBags = totalCementKg / 50;
  const totalSandKg = mix.sandKg * mult;
  const totalB0Kg = mix.brita0Kg * mult;
  const totalB1Kg = mix.brita1Kg * mult;
  const totalWaterL = mix.waterL * mult;

  const orderB0M3 = totalB0Kg / 1000 / factorB0;
  const orderB1M3 = totalB1Kg / 1000 / factorB1;

  const otherFcks = ([15, 20, 25, 30] as const).filter((f) => f !== targetFck);

  return {
    id: `calc-concrete-m3-${targetFck}-${mult}`,
    title: isScaled
      ? `Consumo Estimado para ${formatPtNumber(mult)} m³ de Concreto fck ${targetFck} MPa (${mix.code})`
      : `Carta Traço Referencial — Concreto fck ${targetFck} MPa (${mix.code})`,
    answerParagraphs: [
      isScaled
        ? `Para produzir **${formatPtNumber(mult)} m³** de concreto **fck ${targetFck} MPa**${!fckMatch ? ' *(classe estrutural padrão adotada como referência)*' : ''} segundo o estudo laboratorial **Sotec Minas STM 0597/26** (cimento **CP III 32 RS**, slump **${mix.slump}**, **a/c = ${formatPtNumber(mix.ac)}**), estima-se **${formatPtNumber(totalCementKg, 0)} kg de cimento** (~**${formatPtNumber(totalBags, 1)} sacos de 50 kg**), **${formatPtNumber(totalB0Kg, 0)} kg de Brita 0** (~**${formatPtNumber(orderB0M3)} m³** operacionais) e **${formatPtNumber(totalB1Kg, 0)} kg de Brita 1** (~**${formatPtNumber(orderB1M3)} m³** operacionais).`
        : `Na Carta Traço **${mix.code} (fck ${targetFck} MPa)** do laudo **Sotec Minas STM 0597/26** (concreto bombeável e convencional, slump **${mix.slump}**, cimento **CP III 32 RS CSN**), os agregados **Brita 0** e **Brita 1** alcançaram resistência real à compressão de **${formatPtNumber(mix.strengthsMpa.d28)} MPa aos 28 dias** (${formatPtNumber(mix.strengthsMpa.d7)} MPa aos 7 dias).`,
      `O traço unitário em peso é **${mix.unitRatioWeight}** *(Cimento : Areia : Brita 0 : Brita 1 : Água)*. Para execução em betoneira, confira na tabela abaixo tanto o consumo por **m³** quanto a medida exata por **saco de 50 kg** e **padiola 40×40 cm**.`
    ],
    highlights: [
      { label: 'Relação a/c', value: formatPtNumber(mix.ac) },
      { label: 'Traço Unitário (Peso)', value: mix.unitRatioWeight },
      { label: 'Resistência 7d / 28d', value: `${formatPtNumber(mix.strengthsMpa.d7)} / ${formatPtNumber(mix.strengthsMpa.d28)} MPa` }
    ],
    table: {
      caption: isScaled
        ? `Materiais p/ 1 m³, p/ ${formatPtNumber(mult)} m³ e p/ 1 saco de 50 kg (volume comercial de brita calculado pelos fatores operacionais ${formatPtNumber(factorB0)} e ${formatPtNumber(factorB1)} t/m³)`
        : `Consumo por 1 m³ de concreto e por 1 saco de cimento de 50 kg (${mix.code} · STM 0597/26)`,
      headers: isScaled
        ? ['Material', 'Por 1 m³', `Total p/ ${formatPtNumber(mult)} m³`, 'Por 1 Saco (50 kg) / Padiola']
        : ['Material', 'Consumo p/ 1 m³', 'Por 1 Saco (50 kg)', 'Padiola (Base 40×40 cm)'],
      rows: isScaled
        ? [
            [
              'Cimento CP III 32 RS',
              `${mix.cementKg} kg`,
              `${formatPtNumber(totalCementKg, 0)} kg (~${formatPtNumber(totalBags, 1)} sc)`,
              '50,0 kg (1 saco)'
            ],
            [
              'Areia Natural',
              `${mix.sandKg} kg`,
              `${formatPtNumber(totalSandKg, 0)} kg`,
              `${formatPtNumber(mix.perBag50Kg.sandKg, 1)} kg (alt. ${mix.padiola40x40Cm.sandCm} cm)`
            ],
            [
              'Brita 0',
              `${mix.brita0Kg} kg`,
              `${formatPtNumber(totalB0Kg, 0)} kg (~${formatPtNumber(orderB0M3)} m³)`,
              `${formatPtNumber(mix.perBag50Kg.brita0Kg, 1)} kg (alt. ${mix.padiola40x40Cm.brita0Cm} cm)`
            ],
            [
              'Brita 1',
              `${mix.brita1Kg} kg`,
              `${formatPtNumber(totalB1Kg, 0)} kg (~${formatPtNumber(orderB1M3)} m³)`,
              `${formatPtNumber(mix.perBag50Kg.brita1Kg, 1)} kg (alt. ${mix.padiola40x40Cm.brita1Cm} cm)`
            ],
            [
              'Água',
              `${mix.waterL} L`,
              `${formatPtNumber(totalWaterL, 0)} L`,
              `${formatPtNumber(mix.perBag50Kg.waterL, 1)} L`
            ]
          ]
        : [
            ['Cimento CP III 32 RS', `${mix.cementKg} kg (~${formatPtNumber(mix.cementKg / 50, 2)} sc)`, '50,0 kg', '1 saco fechado'],
            ['Areia Natural', `${mix.sandKg} kg`, `${formatPtNumber(mix.perBag50Kg.sandKg, 1)} kg`, `40×40 × ${mix.padiola40x40Cm.sandCm} cm`],
            [
              'Brita 0',
              `${mix.brita0Kg} kg (~${formatPtNumber(mix.brita0Kg / 1000 / factorB0)} m³)`,
              `${formatPtNumber(mix.perBag50Kg.brita0Kg, 1)} kg`,
              `40×40 × ${mix.padiola40x40Cm.brita0Cm} cm`
            ],
            [
              'Brita 1',
              `${mix.brita1Kg} kg (~${formatPtNumber(mix.brita1Kg / 1000 / factorB1)} m³)`,
              `${formatPtNumber(mix.perBag50Kg.brita1Kg, 1)} kg`,
              `40×40 × ${mix.padiola40x40Cm.brita1Cm} cm`
            ],
            ['Água', `${mix.waterL} L`, `${formatPtNumber(mix.perBag50Kg.waterL, 1)} L`, 'Descontar umidade da areia']
          ]
    },
    technicalNote: `${mix.structuralNote} Todo traço laboratorial deve ser validado pelo profissional responsável da obra antes da concretagem.`,
    sources: [
      {
        study: 'Sotec Minas · Rel. STM 0597/26 (Fev/2026)',
        norm: 'ABNT NBR 7211:2022 · NBR 6118 · NBR 5739:2018'
      }
    ],
    followUpQuestions: [
      `Qual o traço para concreto fck ${otherFcks[1] ?? 30} MPa?`,
      `Qual o traço para concreto fck ${otherFcks[0] ?? 20} MPa?`,
      'Posso usar Pó de Pedra para corrigir a areia fina do Rio São Francisco?'
    ],
    actions: [
      {
        label: isScaled
          ? `Cotar ${formatPtNumber(orderB0M3)} m³ B0 + ${formatPtNumber(orderB1M3)} m³ B1`
          : 'Cotar Brita 0 e Brita 1 no WhatsApp',
        href: buildWhatsAppUrl(
          isScaled
            ? `Olá! Vim pelo Assistente Técnico da Brasil Terra (cálculo p/ ${formatPtNumber(mult)} m³ de concreto fck ${targetFck} MPa) e gostaria de cotar:\n• Brita 0: ~${formatPtNumber(orderB0M3)} m³\n• Brita 1: ~${formatPtNumber(orderB1M3)} m³`
            : `Olá! Vim pelo Assistente Técnico da Brasil Terra e gostaria de cotar Brita 0 e Brita 1 para concreto fck ${targetFck} MPa.`
        ),
        variant: 'whatsapp',
        external: true
      },
      { label: 'Ver Brita 1', href: '/materiais/brita-1', variant: 'outline' }
    ],
    confidence: 'exact-calculator'
  };
}

/**
 * 2) Calculadora dinâmica de conversão Volume (m³) ↔ Peso (toneladas) usando os fatores da .env.
 */
export function tryResolveWeightVolumeConversion(
  query: AnalyzedQuery
): ChatResponsePayload | null {
  const { normalized, topics, materials } = query;

  // Não interceptar perguntas de concreto/traço nem ensaio estrito NBR 16972
  if (topics.includes('concreto-tracos') || /\b16972\b|\bestufa\b/.test(normalized)) {
    return null;
  }

  const m3Match = normalized.match(/\b(\d+(?:\.\d+)?)\s*m3\b/);
  const tonMatch = normalized.match(/\b(\d+(?:\.\d+)?)\s*(?:toneladas?|ton|t)\b(?!\/m3)/);

  const hasConversionCue =
    topics.includes('massa-conversao') || Boolean(m3Match) || Boolean(tonMatch);

  if (!hasConversionCue) return null;

  // Ignorar perguntas puramente comerciais ("quanto custa 10 m3") para cair no fluxo comercial
  if (query.isCommercialPriceOrFreight && !/\b(pesa|peso|toneladas?|ton|fator|converter|conversao)\b/.test(normalized)) {
    return null;
  }

  const productSlugs = materials.filter(
    (m): m is MaterialItem['slug'] => m !== 'rocha-matriz'
  );
  const selectedMaterial =
    productSlugs.length === 1
      ? MATERIALS.find((m) => m.slug === productSlugs[0]) ?? null
      : null;

  // Caso 1: Material específico + quantidade em m³ ou toneladas
  if (selectedMaterial && (m3Match || tonMatch)) {
    const factor = selectedMaterial.factor;

    if (factor === null) {
      const qtyLabel = m3Match ? `${formatPtNumber(Number(m3Match[1]))} m³` : `${formatPtNumber(Number(tonMatch![1]))} t`;
      return {
        id: `calc-conv-consult-${selectedMaterial.slug}`,
        title: `Conversão m³ ↔ Toneladas — ${selectedMaterial.name}`,
        answerParagraphs: [
          `A **${selectedMaterial.name}** é comercializada em **metros cúbicos (m³)** e seu fator operacional de conversão em toneladas é tratado **sob consulta comercial**, em função da granulometria graúda dos blocos de rocha no carregamento.`,
          `Como referência física de laboratório (**Solocap**), a rocha matriz de Arenito Arcósio possui **massa específica aparente dos sólidos de 2,680 g/cm³** e baixíssima absorção de água (**0,67%**).`
        ],
        highlights: [
          { label: 'Comercialização', value: 'Metro cúbico (m³)' },
          { label: 'Massa Esp. da Rocha', value: '2,680 g/cm³' },
          { label: 'Fator Operacional', value: 'Sob consulta' }
        ],
        followUpQuestions: [
          'Onde utilizar a Pedra de Mão em gabiões e drenagem?',
          'Quanto pesa 1 m³ de Brita 1, Brita 0 e Bica Corrida?'
        ],
        actions: [
          {
            label: `Consultar ${qtyLabel} de ${selectedMaterial.name} no WhatsApp`,
            href: buildWhatsAppUrl(
              `Olá! Vim pelo Assistente Técnico da Brasil Terra e gostaria de consultar disponibilidade e equivalência para ${qtyLabel} de ${selectedMaterial.name}.`
            ),
            variant: 'whatsapp',
            external: true
          }
        ],
        confidence: 'exact-calculator'
      };
    }

    const isTonToM3 = Boolean(tonMatch) && !m3Match;
    const inputVal = Number(isTonToM3 ? tonMatch![1] : m3Match![1]);
    if (!Number.isFinite(inputVal) || inputVal <= 0 || inputVal > 1_000_000) return null;

    const m3Val = isTonToM3 ? inputVal / factor : inputVal;
    const tonVal = isTonToM3 ? inputVal : inputVal * factor;

    return {
      id: `calc-conv-${selectedMaterial.slug}-${isTonToM3 ? 't' : 'm3'}-${inputVal}`,
      title: isTonToM3
        ? `${formatPtNumber(tonVal)} t de ${selectedMaterial.name} = ${formatPtNumber(m3Val)} m³`
        : `${formatPtNumber(m3Val)} m³ de ${selectedMaterial.name} = ${formatPtNumber(tonVal)} toneladas`,
      answerParagraphs: [
        isTonToM3
          ? `Aplicando o fator operacional da Brasil Terra para **${selectedMaterial.name}** (**${formatPtNumber(factor)} t/m³**), **${formatPtNumber(tonVal)} toneladas** equivalem a **${formatPtNumber(m3Val)} m³** *(${formatPtNumber(tonVal)} ÷ ${formatPtNumber(factor)} = ${formatPtNumber(m3Val)} m³)*.`
          : `Aplicando o fator operacional da Brasil Terra para **${selectedMaterial.name}** (**${formatPtNumber(factor)} t/m³**), **${formatPtNumber(m3Val)} m³** pesam aproximadamente **${formatPtNumber(tonVal)} toneladas** *(${formatPtNumber(m3Val)} × ${formatPtNumber(factor)} = ${formatPtNumber(tonVal)} t)*.`,
        `A comercialização na Brasil Terra é realizada em **m³**. Na prática da obra, o peso real na balança pode variar levemente conforme a umidade natural e a acomodação da carga.`
      ],
      highlights: [
        { label: 'Volume', value: `${formatPtNumber(m3Val)} m³` },
        { label: 'Peso Estimado', value: `${formatPtNumber(tonVal)} t` },
        { label: 'Fator Operacional', value: `${formatPtNumber(factor)} t/m³` }
      ],
      followUpQuestions: [
        `Quais as especificações de laudo de ${selectedMaterial.name}?`,
        'Ver tabela de peso por m³ de todos os materiais',
        'Qual a diferença entre o fator operacional e a massa unitária seca NBR 16972?'
      ],
      actions: [
        {
          label: `Cotar ${formatPtNumber(m3Val)} m³ de ${selectedMaterial.name}`,
          href: buildWhatsAppUrl(
            `Olá! Vim pelo Assistente Técnico da Brasil Terra e gostaria de cotar:\n• Material: ${selectedMaterial.name}\n• Volume: ${formatPtNumber(m3Val)} m³ (~${formatPtNumber(tonVal)} t)`
          ),
          variant: 'whatsapp',
          external: true
        },
        {
          label: 'Abrir na Calculadora m³ ↔ t',
          href: `/calculadora?material=${selectedMaterial.slug}`,
          variant: 'outline'
        }
      ],
      confidence: 'exact-calculator'
    };
  }

  // Caso 2: Pergunta de conversão com número genérico sem material único (ex.: "quanto pesa 12 m3?" ou "20 toneladas em m3")
  // OU pergunta sobre fator operacional de um material específico ("qual o peso do m3 da brita 1?")
  if (selectedMaterial && !m3Match && !tonMatch) {
    const factor = selectedMaterial.factor;
    return {
      id: `calc-factor-single-${selectedMaterial.slug}`,
      title: `Peso por m³ (Fator Operacional) — ${selectedMaterial.name}`,
      answerParagraphs: [
        factor !== null
          ? `O fator operacional de conversão de **${selectedMaterial.name}** na Brasil Terra Mineração é de **${formatPtNumber(factor)} t/m³** — ou seja, **1,00 m³ equivale a aproximadamente ${formatPtNumber(factor)} tonelada(s)** (${formatPtNumber(factor * 1000, 0)} kg), e **10 toneladas equivalem a ${formatPtNumber(10 / factor)} m³**.`
          : `Para **${selectedMaterial.name}**, a comercialização ocorre em **m³** e a conversão operacional para toneladas é realizada **sob consulta comercial** (a rocha matriz possui massa específica aparente de **2,680 g/cm³**).`
      ],
      highlights: [
        { label: 'Material', value: selectedMaterial.name },
        { label: '1 m³ equivale a', value: formatFactorLabel(factor, 't') },
        {
          label: '10 t equivalem a',
          value: factor !== null ? `${formatPtNumber(10 / factor)} m³` : 'Sob consulta'
        }
      ],
      followUpQuestions: [
        `Quanto pesa 15 m³ de ${selectedMaterial.name}?`,
        `Ver ficha completa de ensaios de ${selectedMaterial.name}`,
        'Ver tabela de fatores de todos os materiais'
      ],
      actions: [
        {
          label: 'Simular volumes na Calculadora',
          href: `/calculadora?material=${selectedMaterial.slug}`,
          variant: 'primary'
        },
        {
          label: `Cotar ${selectedMaterial.name} no WhatsApp`,
          href: buildWhatsAppUrl(selectedMaterial.whatsappConsultText),
          variant: 'whatsapp',
          external: true
        }
      ],
      confidence: 'exact-calculator'
    };
  }

  if (m3Match || tonMatch) {
    const isTonToM3 = Boolean(tonMatch) && !m3Match;
    const val = Number(isTonToM3 ? tonMatch![1] : m3Match![1]);
    if (!Number.isFinite(val) || val <= 0 || val > 1_000_000) return null;

    return {
      id: `calc-conv-all-${isTonToM3 ? 't' : 'm3'}-${val}`,
      title: isTonToM3
        ? `Conversão de ${formatPtNumber(val)} toneladas para m³ por Agregado`
        : `Peso Estimado para ${formatPtNumber(val)} m³ por Agregado`,
      answerParagraphs: [
        isTonToM3
          ? `Confira abaixo quantos **metros cúbicos (m³)** correspondem a **${formatPtNumber(val)} toneladas** em cada material da linha principal da Brasil Terra:`
          : `Confira abaixo o peso estimado em **toneladas (t)** para **${formatPtNumber(val)} m³** em cada material da linha principal da Brasil Terra:`
      ],
      table: {
        caption: 'Cálculo baseado nos fatores operacionais vigentes da Brasil Terra Mineração',
        headers: ['Agregado', 'Fator Operacional', isTonToM3 ? `${formatPtNumber(val)} t equivalem a` : `${formatPtNumber(val)} m³ pesam`],
        rows: MATERIALS.map((m) => [
          m.name,
          formatFactorLabel(m.factor),
          m.factor !== null
            ? isTonToM3
              ? `${formatPtNumber(val / m.factor)} m³`
              : `${formatPtNumber(val * m.factor)} t`
            : 'Sob consulta comercial'
        ])
      },
      followUpQuestions: [
        'Qual a diferença entre Brita 0 e Brita 1?',
        'Qual a massa unitária solta seca ensaiada em laboratório (NBR 16972)?'
      ],
      actions: [
        { label: 'Abrir Calculadora Interativa', href: '/calculadora', variant: 'primary' },
        { label: 'Solicitar Cotação', href: '/contato#cotacao', variant: 'outline' }
      ],
      confidence: 'exact-calculator'
    };
  }

  return null;
}

const RICH_COMPARISON_META: Record<
  Exclude<CanonicalMaterialEntity, 'rocha-matriz'>,
  {
    dmc: string;
    mf: string;
    shapeDnit: string;
    shapeAbnt: string;
    resistanceOrPurity: string;
    bestFor: string;
  }
> = {
  'po-de-pedra': {
    dmc: 'Fino de britagem (< 4,8 mm)',
    mf: '—',
    shapeDnit: '—',
    shapeAbnt: '—',
    resistanceOrPurity: 'Equiv. de Areia: 91,2% (alta pureza)',
    bestFor: 'Assentamento de pavers, blocos/pré-moldados, CBUQ e correção de areia fina'
  },
  'brita-0': {
    dmc: '12,5 mm (Pedrisco)',
    mf: '6,1 (2024) / 5,47 (2026)',
    shapeDnit: '0,83 (DNIT ME 424)',
    shapeAbnt: '1,9 (Paquímetro NBR 7809)',
    resistanceOrPurity: 'LA: 38,4% · Pulv.: 0,39% · Abs.: 1,79%',
    bestFor: 'Concreto bombeável, armaduras densas, lajes, contrapisos, blocos e asfalto'
  },
  'brita-1': {
    dmc: '19,5 mm (19 mm nominal)',
    mf: '7,0 (2024) / 6,92 (2026)',
    shapeDnit: '0,78 (DNIT ME 424)',
    shapeAbnt: '2,2 (Paquímetro NBR 7809)',
    resistanceOrPurity: 'LA: 36,6% · Pulv.: 0,31% · Abs.: 1,69%',
    bestFor: 'Concreto estrutural (15 a 30+ MPa), pilares, vigas, fundações, CBUQ e drenagem'
  },
  'bica-corrida': {
    dmc: 'Graduado misto (Britas + Finos)',
    mf: 'Curva contínua p/ compactação',
    shapeDnit: 'Base em britas cúbicas (0,78–0,83)',
    shapeAbnt: '—',
    resistanceOrPurity: 'Rocha LA 36,6–38,4% · Finos EA 91,2%',
    bestFor: 'Bases e sub-bases rodoviárias, pátios de caminhões, acessos e estradas'
  },
  'pedra-de-mao': {
    dmc: 'Fragmento de rocha graúdo',
    mf: '—',
    shapeDnit: 'Bloco graúdo',
    shapeAbnt: '—',
    resistanceOrPurity: 'Dens.: 2,680 g/cm³ · Abs.: 0,67% · Choque: 4,2%',
    bestFor: 'Gabiões, muros de arrimo, enrocamentos, concreto ciclópico e drenagem pesada'
  }
};

/**
 * 3) Comparador dinâmico lado a lado entre 2 ou 3 materiais do portfólio.
 */
export function tryResolveMaterialComparison(
  query: AnalyzedQuery
): ChatResponsePayload | null {
  if (!query.isComparison) return null;

  const slugs = query.materials.filter(
    (m): m is Exclude<CanonicalMaterialEntity, 'rocha-matriz'> => m !== 'rocha-matriz'
  );
  if (slugs.length < 2) return null;

  const selected = slugs
    .slice(0, 3)
    .map((slug) => MATERIALS.find((m) => m.slug === slug))
    .filter((m): m is MaterialItem => Boolean(m));

  if (selected.length < 2) return null;

  const namesTitle = selected.map((m) => m.name).join(' vs. ');

  return {
    id: `calc-compare-${selected.map((s) => s.slug).join('-')}`,
    title: `Comparativo Técnico — ${namesTitle}`,
    answerParagraphs: [
      selected.some((s) => s.slug === 'brita-0') && selected.some((s) => s.slug === 'brita-1')
        ? `Na prática, a diferença principal é o **tamanho da pedra**: a **Brita 0 (Pedrisco)** é a pedrinha pequena (~1 cm), ótima para contrapiso, calçada, laje pré-moldada fina e lugares estreitos com muito ferro; já a **Brita 1** é a pedra média (~2 cm), a mais usada para dar força ao concreto de colunas, vigas, alicerces e fazer drenos de água.`
        : `Confira abaixo a diferença prática e os dados de cada material da Brasil Terra (${namesTitle}):`
    ],
    table: {
      caption: 'Matriz comparativa consolidada (Laudos Qualytec 2024, Sotec STM 0597/26 e Solocap)',
      headers: ['Parâmetro', ...selected.map((m) => m.name)],
      rows: [
        ['Categoria', ...selected.map((m) => m.category)],
        ['DMC / Granulometria', ...selected.map((m) => RICH_COMPARISON_META[m.slug].dmc)],
        ['Módulo de Finura', ...selected.map((m) => RICH_COMPARISON_META[m.slug].mf)],
        ['Índice de Forma (DNIT)', ...selected.map((m) => RICH_COMPARISON_META[m.slug].shapeDnit)],
        ['Índice de Forma (ABNT)', ...selected.map((m) => RICH_COMPARISON_META[m.slug].shapeAbnt)],
        [
          'Resistência / Pureza',
          ...selected.map((m) => RICH_COMPARISON_META[m.slug].resistanceOrPurity)
        ],
        ['Fator Operacional', ...selected.map((m) => formatFactorLabel(m.factor))],
        ['Uso Principal', ...selected.map((m) => RICH_COMPARISON_META[m.slug].bestFor)]
      ]
    },
    sources: [
      {
        study: 'Qualytec (Abr/2024) · Sotec STM 0597/26 (Fev/2026) · Solocap',
        norm: 'ABNT NBR 7211 · DNIT ME 424'
      }
    ],
    followUpQuestions: [
      'Qual o traço de concreto 25 MPa usando Brita 0 + Brita 1?',
      'Qual material escolher para pavimentação e pátio pesado?',
      `Quanto pesa 20 m³ de ${selected[0].name}?`
    ],
    actions: [
      {
        label: `Ver ficha de ${selected[0].name}`,
        href: `/materiais/${selected[0].slug}`,
        variant: 'outline'
      },
      {
        label: 'Cotar materiais no WhatsApp',
        href: buildWhatsAppUrl(
          `Olá! Comparei ${namesTitle} no Assistente Técnico do site e gostaria de solicitar cotação.`
        ),
        variant: 'whatsapp',
        external: true
      }
    ],
    confidence: 'exact-calculator'
  };
}
