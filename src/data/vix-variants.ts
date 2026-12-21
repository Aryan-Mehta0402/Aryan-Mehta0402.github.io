// RMSE of each India VIX replica variant against the official index, in vol points.
// Source: reports/surface/SURFACE_CHECKS.md, section 5, of the volatility engine.
// The variant was chosen on 2019–2023 only; the 2024–2026 column played no part in the choice.

export const filters = {
  all_traded: 'Every traded out-of-the-money option',
  spec: 'Liquid strikes only (the project spec)',
  cboe: 'CBOE’s strike cut-off',
} as const;

export const rolls = { 0: 'never roll', 2: 'roll with 2 days left', 3: 'roll with 3 days left' } as const;

export const variants: { filter: keyof typeof filters; roll: keyof typeof rolls; inSample: number; outOfSample: number; chosen?: boolean }[] = [
  { filter: 'all_traded', roll: 0, inSample: 0.372, outOfSample: 0.205 },
  { filter: 'all_traded', roll: 2, inSample: 0.35, outOfSample: 0.146, chosen: true },
  { filter: 'all_traded', roll: 3, inSample: 0.378, outOfSample: 0.222 },
  { filter: 'spec', roll: 0, inSample: 0.729, outOfSample: 0.378 },
  { filter: 'spec', roll: 2, inSample: 0.715, outOfSample: 0.343 },
  { filter: 'spec', roll: 3, inSample: 0.717, outOfSample: 0.354 },
  { filter: 'cboe', roll: 0, inSample: 1.221, outOfSample: 0.731 },
  { filter: 'cboe', roll: 2, inSample: 1.214, outOfSample: 0.715 },
  { filter: 'cboe', roll: 3, inSample: 1.226, outOfSample: 0.723 },
];
