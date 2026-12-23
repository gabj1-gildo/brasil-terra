import { MaterialFactorSlug } from './envFactors';

export interface MaterialPriceTier {
  avista: number | null; // Dinheiro ou Pix
  cartao: number | null; // Cartão
}

function parseOptionalServerPrice(raw: string | undefined): number | null {
  const cleaned = raw
    ?.trim()
    .replace(/^['"\s]+|['"\s]+$/g, '')
    .replace(/^R\$\s*/i, '')
    .trim();
  if (!cleaned) return null;
  const lower = cleaned.toLowerCase();
  if (
    lower === 'null' ||
    lower === 'none' ||
    lower === 'sob_consulta' ||
    lower === 'sob-consulta'
  ) {
    return null;
  }
  const parsed = Number(cleaned.replace(',', '.'));
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return Math.round(parsed * 100) / 100;
}

/**
 * Lê preços por m³ para retirada na pedreira configurados no servidor (.env):
 * - À vista (Dinheiro ou Pix): PRICE_AVISTA_* (com fallback para PRICE_M3_*)
 * - Cartão: PRICE_CARTAO_*
 * Campos em branco permanecem automaticamente como "Sob consulta no WhatsApp".
 */
export function getConfiguredMaterialPrices(): Record<MaterialFactorSlug, MaterialPriceTier> {
  return {
    'po-de-pedra': {
      avista: parseOptionalServerPrice(
        process.env.PRICE_AVISTA_PO_DE_PEDRA ?? process.env.PRICE_M3_PO_DE_PEDRA
      ),
      cartao: parseOptionalServerPrice(process.env.PRICE_CARTAO_PO_DE_PEDRA)
    },
    'brita-0': {
      avista: parseOptionalServerPrice(
        process.env.PRICE_AVISTA_BRITA_0 ?? process.env.PRICE_M3_BRITA_0
      ),
      cartao: parseOptionalServerPrice(process.env.PRICE_CARTAO_BRITA_0)
    },
    'brita-1': {
      avista: parseOptionalServerPrice(
        process.env.PRICE_AVISTA_BRITA_1 ?? process.env.PRICE_M3_BRITA_1
      ),
      cartao: parseOptionalServerPrice(process.env.PRICE_CARTAO_BRITA_1)
    },
    'bica-corrida': {
      avista: parseOptionalServerPrice(
        process.env.PRICE_AVISTA_BICA_CORRIDA ?? process.env.PRICE_M3_BICA_CORRIDA
      ),
      cartao: parseOptionalServerPrice(process.env.PRICE_CARTAO_BICA_CORRIDA)
    },
    'pedra-de-mao': {
      avista: parseOptionalServerPrice(
        process.env.PRICE_AVISTA_PEDRA_DE_MAO ?? process.env.PRICE_M3_PEDRA_DE_MAO
      ),
      cartao: parseOptionalServerPrice(process.env.PRICE_CARTAO_PEDRA_DE_MAO)
    }
  };
}

export function hasAnyPriceTier(tier: MaterialPriceTier | undefined): boolean {
  if (!tier) return false;
  return (tier.avista !== null && tier.avista > 0) || (tier.cartao !== null && tier.cartao > 0);
}
