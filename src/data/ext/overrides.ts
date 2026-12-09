import type { RichPageContent } from "@/data/page-content";
import { OVERRIDES_1 } from "./overrides-1";
import { OVERRIDES_2 } from "./overrides-2";
import { OVERRIDES_3 } from "./overrides-3";
import { OVERRIDES_4 } from "./overrides-4";

/** Page-specific copy for existing pages that used to fall back to the generic template. */
export const PAGE_OVERRIDES: Record<string, Partial<RichPageContent>> = {
  ...OVERRIDES_1,
  ...OVERRIDES_2,
  ...OVERRIDES_3,
  ...OVERRIDES_4,
};
