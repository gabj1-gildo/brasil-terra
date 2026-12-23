export interface DiscountCalcResult {
  hasDiscount: boolean;
  discountPct: number;
  savings: number;
}

export function getDiscountInfo(
  avista: number | null | undefined,
  cartao: number | null | undefined
): DiscountCalcResult {
  if (
    typeof avista === 'number' &&
    avista > 0 &&
    typeof cartao === 'number' &&
    cartao > avista
  ) {
    const savings = Math.round((cartao - avista) * 100) / 100;
    const discountPct = Math.max(1, Math.round(((cartao - avista) / cartao) * 100));
    return { hasDiscount: true, discountPct, savings };
  }
  return { hasDiscount: false, discountPct: 0, savings: 0 };
}

export function formatBrl(val: number, compactWhole = false): string {
  const isWhole = compactWhole && Number.isInteger(val);
  return val.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2
  });
}
