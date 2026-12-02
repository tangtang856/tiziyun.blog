import { BrandNarrative, BRAND_NARRATIVES_PART1 } from "./brand-narratives-part1.js";
import { BRAND_NARRATIVES_PART2 } from "./brand-narratives-part2.js";

export type { BrandNarrative };

export const BRAND_NARRATIVES: Record<string, BrandNarrative> = {
  ...BRAND_NARRATIVES_PART1,
  ...BRAND_NARRATIVES_PART2
};
