/**
 * Canine size-class puppy growth curves based on peer-reviewed WALTHAM Centre
 * for Pet Nutrition research:
 * - Hawthorne et al. (2004), "Body-weight changes during growth in puppies of
 *   different breeds", J. Nutr. 134(8 Suppl):2027S–2030S (PMID: 15284394).
 * - Salt et al. (2017), "Growth standard charts for monitoring bodyweight in
 *   dogs of different sizes", PLOS ONE 12(9):e0182064 (DOI: 10.1371/journal.pone.0182064).
 *
 * KEY INSIGHT: growth curves are a property of SIZE CLASS, not of individual
 * breeds. We store 5 curves, not 300. A breed inherits its curve from its
 * size class — which is why the dataset is cheap to extend and hard to copy.
 *
 * Each point is [age in months, % of adult body weight expected].
 */

export type SizeClass = 'toy' | 'small' | 'medium' | 'large' | 'giant';

export interface GrowthCurve {
  /** [age in months, percent of adult weight] */
  points: Array<[number, number]>;
  /** Approximate age at which adult body weight is reached, in months. */
  matureAtMonths: number;
  source: string;
}

// Size-class boundaries in kg. These match the WSAVA size-class definitions
// and the size bands used by major veterinary references (and by Google's own
// AI Overview table, which uses ≤10 / 10–25 / 25–45 / 45+ kg).
export const SIZE_CLASS_BOUNDS: Record<SizeClass, { min: number; max: number }> = {
  toy: { min: 0, max: 4 },
  small: { min: 4, max: 10 },
  medium: { min: 10, max: 25 },
  large: { min: 25, max: 45 },
  giant: { min: 45, max: 200 },
};

export const GROWTH_CURVES: Record<SizeClass, GrowthCurve> = {
  giant: {
    points: [
      [0, 0], [1, 6], [2, 13], [3, 21], [4, 30], [5, 40],
      [6, 50], [7, 58], [9, 72], [12, 85], [15, 96], [18, 100],
    ],
    matureAtMonths: 18,
    source: 'WALTHAM Growth Standards (Salt et al., 2017; Hawthorne et al., 2004) — giant breeds',
  },
  large: {
    points: [
      [0, 0], [1, 8], [2, 16], [3, 25], [4, 35], [5, 45],
      [6, 55], [7, 64], [9, 78], [12, 92], [15, 100], [18, 100],
    ],
    matureAtMonths: 15,
    source: 'WALTHAM Growth Standards (Salt et al., 2017; Hawthorne et al., 2004) — large breeds',
  },
  medium: {
    points: [
      [0, 0], [1, 15], [2, 35], [3, 50], [4, 62], [5, 72],
      [6, 79], [7, 85], [9, 92], [12, 100], [15, 100],
    ],
    matureAtMonths: 12,
    source: 'WALTHAM Growth Standards (Salt et al., 2017; Hawthorne et al., 2004) — medium breeds',
  },
  small: {
    points: [
      [0, 0], [1, 18], [2, 40], [3, 55], [4, 67], [5, 76],
      [6, 83], [7, 89], [9, 94], [12, 100], [15, 100],
    ],
    matureAtMonths: 12,
    source: 'WALTHAM Growth Standards (Salt et al., 2017; Hawthorne et al., 2004) — small breeds',
  },
  toy: {
    points: [
      [0, 0], [1, 20], [2, 44], [3, 60], [4, 72], [5, 81],
      [6, 87], [7, 92], [9, 96], [10, 100], [12, 100],
    ],
    matureAtMonths: 10,
    source: 'WALTHAM Growth Standards (Salt et al., 2017; Hawthorne et al., 2004) — toy breeds',
  },
};

/**
 * Percent of adult weight expected at a given age, linearly interpolated
 * between the published curve points.
 */
export function growthPercentAtAge(sizeClass: SizeClass, ageMonths: number): number {
  const curve = GROWTH_CURVES[sizeClass];
  const pts = curve.points;

  if (ageMonths <= 0) return 0;
  if (ageMonths >= pts[pts.length - 1][0]) return 100;

  for (let i = 0; i < pts.length - 1; i++) {
    const [m0, p0] = pts[i];
    const [m1, p1] = pts[i + 1];
    if (ageMonths >= m0 && ageMonths <= m1) {
      const t = m1 === m0 ? 0 : (ageMonths - m0) / (m1 - m0);
      return p0 + (p1 - p0) * t;
    }
  }
  return 100;
}
