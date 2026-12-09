import gdp from "./world-bank/gdp-per-capita.json";

/*
 * Fair Price Guarantee: every rate, tier and country figure for the page lives here.
 *
 * DRAFT POLICY. The bands below are suggestions and no discount percentage has been approved.
 * While DISCOUNTS_APPROVED is false the page shows "Rate To Be Confirmed" in place of any percentage.
 * Set each tier's `discount` and flip the flag only after the owner approves the rates (and legal has reviewed the rules).
 */
export const DISCOUNTS_APPROVED = false;

export type TierId = "standard" | "tier-1" | "tier-2" | "tier-3" | "review";

export interface Tier {
  id: TierId;
  label: string;
  /** GDP per capita band in US$ (inclusive lower bound, exclusive upper). null = open ended. */
  minGdp: number | null;
  maxGdp: number | null;
  /** Percentage off list price. null = not decided. Only shown when DISCOUNTS_APPROVED is true. */
  discount: number | null;
}

export const TIERS: Tier[] = [
  { id: "standard", label: "Standard", minGdp: 30000, maxGdp: null, discount: 0 },
  { id: "tier-1", label: "Tier 1", minGdp: 12000, maxGdp: 30000, discount: null },
  { id: "tier-2", label: "Tier 2", minGdp: 4000, maxGdp: 12000, discount: null },
  { id: "tier-3", label: "Tier 3", minGdp: null, maxGdp: 4000, discount: null },
  { id: "review", label: "Individual Review", minGdp: null, maxGdp: null, discount: null },
];

export const tierById = (id: TierId): Tier => TIERS.find((t) => t.id === id)!;

export interface CountryRow {
  code: string;
  code3: string;
  name: string;
  region: string;
  gdpPerCapita: number | null;
  /** Year of the World Bank figure. */
  year: number | null;
  tier: TierId;
}

function tierFor(v: number | null): TierId {
  if (v == null) return "review";
  if (v >= 30000) return "standard";
  if (v >= 12000) return "tier-1";
  if (v >= 4000) return "tier-2";
  return "tier-3";
}

export const GDP_SOURCE = {
  name: gdp.source,
  url: gdp.url,
  fetchedAt: gdp.fetchedAt,
  lastUpdatedByWorldBank: gdp.lastUpdatedByWorldBank,
};

export const COUNTRIES: CountryRow[] = gdp.countries.map((c) => ({
  code: c.code,
  code3: c.code3,
  name: c.name,
  region: c.region,
  gdpPerCapita: c.gdp,
  year: c.year,
  tier: tierFor(c.gdp),
}));
