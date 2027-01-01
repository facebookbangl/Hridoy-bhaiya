/**
 * Pure New Year Special Discount Campaign 2027 helper for ZERO POINT FF.
 *
 * IMPORTANT:
 * - Never mutates `account.price` in storage or state.
 * - Always computes the discount idempotently from the original account price
 *   so discounts can NEVER be double-applied.
 */

export interface NewYearPricing {
  originalPrice: number;
  discountAmount: number;
  finalPrice: number;
  hasDiscount: boolean;
}

export const NEW_YEAR_CAMPAIGN_LABEL = 'New Year 2027';

/**
 * Tiered discount schedule based on original account price (BDT):
 * - 1,000–1,999  -> 200 off
 * - 2,000–2,999  -> 300 off
 * - 3,000–3,999  -> 400 off
 * - 4,000–4,999  -> 500 off
 * - 5,000–5,999  -> 600 off
 * - 6,000–6,999  -> 700 off
 * - 7,000–7,999  -> 800 off
 * - 8,000–8,999  -> 900 off
 * - 9,000–9,999  -> 1,000 off
 * - 10,000+      -> 1,200 off
 */
export function getNewYearDiscountAmount(originalPrice: number): number {
  const price = Number(originalPrice);
  if (!Number.isFinite(price) || price < 1000) {
    return 0;
  }
  if (price >= 10000) {
    return 1200;
  }
  const tier = Math.floor(price / 1000); // 1..9
  return Math.min(1000, (tier + 1) * 100);
}

/**
 * Returns immutable pricing breakdown derived from the original account price.
 */
export function getNewYearPricing(originalPrice: number): NewYearPricing {
  const safeOriginal = Number.isFinite(Number(originalPrice)) ? Math.max(0, Number(originalPrice)) : 0;
  const discountAmount = Math.min(safeOriginal, getNewYearDiscountAmount(safeOriginal));
  const finalPrice = Math.max(0, safeOriginal - discountAmount);

  return {
    originalPrice: safeOriginal,
    discountAmount,
    finalPrice,
    hasDiscount: discountAmount > 0,
  };
}

export function formatBnAmount(amount: number): string {
  return Number(amount || 0).toLocaleString('bn-BD');
}
