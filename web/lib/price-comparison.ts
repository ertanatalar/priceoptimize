export function parseComparisonInput(value: string): number {
  const normalized = value.trim().replace(',', '.');
  return /^\d+(?:\.\d+)?$/.test(normalized) ? Number(normalized) : Number.NaN;
}

/** Compare like-for-like prices; this calculates scenarios, not future demand. */
export function comparePrices(ownPrice: number, competitorPrice: number, unitCost: number) {
  if (![ownPrice, competitorPrice, unitCost].every(Number.isFinite)
    || ownPrice <= 0 || competitorPrice <= 0 || unitCost < 0) return null;

  const contribution = ownPrice - unitCost;
  const competitorContribution = competitorPrice - unitCost;
  const gapPercent = ((ownPrice - competitorPrice) / competitorPrice) * 100;
  const marginPercent = (contribution / ownPrice) * 100;
  const competitorMarginPercent = (competitorContribution / competitorPrice) * 100;
  const volumeChangePercent = contribution > 0 && competitorContribution > 0
    ? (contribution / competitorContribution - 1) * 100 : null;

  if (![contribution, competitorContribution, gapPercent, marginPercent, competitorMarginPercent,
    ...(volumeChangePercent === null ? [] : [volumeChangePercent])].every(Number.isFinite)) return null;
  return { contribution, competitorContribution, gapPercent, marginPercent, competitorMarginPercent, volumeChangePercent };
}
