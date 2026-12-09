/*
 * Awards and recognition. Two lists, nothing else.
 *
 *  - verifiedAwards: STARTS EMPTY. Add an entry only for an award that has really been issued and can be checked
 *    on the issuing platform. Each needs the exact title, issuer, year and a proof link.
 *  - recognitionPlatforms: public review platforms where customers may review the product in future.
 *    They are not awards and carry no rating.
 */

export const BRAND = "The Magic Tracker";
export const CATEGORY = "Asset Management Software";

export interface Recognition {
  id: string;
  /** Issuing platform. */
  platform: string;
  /** Two-letter text monogram (no trademarked logos). */
  mark: string;
  /** Award title (verified) or badge title (platform). */
  title: string;
  category: string;
  description: string;
  status: "verified" | "potential";
  /** Verified awards only. */
  year?: number;
  /** Verified awards only: link where the award can be checked. */
  proofUrl?: string;
}

export const verifiedAwards: Recognition[] = [];

const mk = (id: string, platform: string, mark: string, title: string, description: string): Recognition => ({
  id, platform, mark, title, description, category: CATEGORY, status: "potential",
});

export const recognitionPlatforms: Recognition[] = [
  mk("g2", "G2", "G2", "Software Reviews", "A peer review marketplace where verified users rate B2B software."),
  mk("capterra", "Capterra", "Ca", "Software Reviews", "A software directory with user reviews to help businesses compare tools."),
  mk("getapp", "GetApp", "GA", "Software Reviews", "A business app discovery site with user reviews and comparisons."),
  mk("software-advice", "Software Advice", "SA", "Software Reviews", "A software review and advisory platform for business buyers."),
  mk("goodfirms", "GoodFirms", "GF", "Software Reviews", "A research and review platform for service providers and software."),
];

/* Clutch and DesignRush are left out on purpose: they list agencies and service firms, not a software product. */

export const recognitionThemes: { title: string; description: string; platforms: string[] }[] = [
  { title: "Industry Awards", description: "Independent industry programmes that recognise asset management software.", platforms: ["G2", "GoodFirms"] },
  { title: "Customer Satisfaction", description: "Recognition earned through verified customer feedback on the product and its support.", platforms: ["G2", "GoodFirms"] },
  { title: "Best Asset Management Software", description: "Category listings for asset management and asset tracking software.", platforms: ["G2", "GoodFirms"] },
  { title: "B2B Software Excellence", description: "Signals of consistent quality for business customers.", platforms: ["G2", "GoodFirms"] },
  { title: "Customer Choice Awards", description: "Recognition driven by what real users say in public reviews.", platforms: ["Capterra", "GetApp", "Software Advice"] },
  { title: "Industry Rankings", description: "Category rankings that compare products on public review data.", platforms: ["G2", "GoodFirms"] },
  { title: "Software & Platform Review Recognition", description: "Badges awarded by software review platforms to well reviewed products.", platforms: ["G2", "Capterra", "GetApp"] },
];
