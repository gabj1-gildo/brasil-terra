export type MaterialFactorSlug =
  | 'po-de-pedra'
  | 'brita-0'
  | 'brita-1'
  | 'bica-corrida'
  | 'pedra-de-mao';

const DEFAULT_FACTORS: Record<MaterialFactorSlug, number | null> = {
  'po-de-pedra': 1.5,
  'brita-0': 1.44,
  'brita-1': 1.43,
  'bica-corrida': 1.6,
  'pedra-de-mao': null
};

function parseEnvFactor(
  publicVal: string | undefined,
  serverVal: string | undefined,
  fallback: number | null
): number | null {
  const raw = (publicVal ?? serverVal)?.trim();
  if (!raw) return fallback;

  const lower = raw.toLowerCase();
  if (
    lower === 'null' ||
    lower === 'none' ||
    lower === 'sob_consulta' ||
    lower === 'sob-consulta'
  ) {
    return null;
  }

  const parsed = Number(raw.replace(',', '.'));
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }

  return Math.round(parsed * 1000) / 1000;
}

/**
 * Fatores operacionais (t/m³) lidos das variáveis de ambiente.
 * Nota: No Next.js, o acesso a process.env.NEXT_PUBLIC_* deve ser literal/estático
 * para que o bundler substitua corretamente os valores no bundle do cliente.
 */
export const MATERIAL_FACTORS: Record<MaterialFactorSlug, number | null> = {
  'po-de-pedra': parseEnvFactor(
    process.env.NEXT_PUBLIC_FACTOR_PO_DE_PEDRA,
    process.env.FACTOR_PO_DE_PEDRA,
    DEFAULT_FACTORS['po-de-pedra']
  ),
  'brita-0': parseEnvFactor(
    process.env.NEXT_PUBLIC_FACTOR_BRITA_0,
    process.env.FACTOR_BRITA_0,
    DEFAULT_FACTORS['brita-0']
  ),
  'brita-1': parseEnvFactor(
    process.env.NEXT_PUBLIC_FACTOR_BRITA_1,
    process.env.FACTOR_BRITA_1,
    DEFAULT_FACTORS['brita-1']
  ),
  'bica-corrida': parseEnvFactor(
    process.env.NEXT_PUBLIC_FACTOR_BICA_CORRIDA,
    process.env.FACTOR_BICA_CORRIDA,
    DEFAULT_FACTORS['bica-corrida']
  ),
  'pedra-de-mao': parseEnvFactor(
    process.env.NEXT_PUBLIC_FACTOR_PEDRA_DE_MAO,
    process.env.FACTOR_PEDRA_DE_MAO,
    DEFAULT_FACTORS['pedra-de-mao']
  )
};

export function formatFactorLabel(
  factor: number | null,
  unit = 't/m³',
  fallbackText = 'Sob consulta'
): string {
  if (factor === null) return fallbackText;
  const formatted = factor.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return unit ? `${formatted} ${unit}` : formatted;
}
