import type { ExtPage } from "../extended-types";

/*
 * Registry entries for pages that have their own designed route (src/app/landing-page and
 * src/app/pricing/fair-price-guarantee). They put the pages into the sitemap, the site map directory and breadcrumbs.
 * The route files render the page; the copy below is only used for metadata and listings.
 */
export const GROUP_E: ExtPage[] = [
  {
    slug: "/landing-page",
    title: "Landing Page",
    category: "Company & Main Website",
    parent: "/",
    audience: "IT, Facilities, Operations and Finance leaders comparing asset tracking tools.",
    purpose: "A single-page tour of the whole product, from the first import to audits and reports.",
    lead: "See how The Magic Tracker takes an organization from a list of assets to a live register, with QR labels, maintenance, audits and reports.",
    problem: ["Assets Drift Out Of Date", "Spreadsheets show a list, not what an asset needs next."],
    solution: ["One Live Register", "One record per asset, with labels, custody, maintenance and reports around it."],
    capabilities: [
      { title: "Asset Register", detail: "Tags, serial numbers, categories and live status." },
      { title: "QR Labels", detail: "Print labels and scan them with any phone camera." },
      { title: "Maintenance And Repairs", detail: "Recurring schedules and repair tracking." },
      { title: "Audits And Reports", detail: "Verify assets and send scheduled reports." },
    ],
    steps: [
      { title: "Import", detail: "Upload your spreadsheet." },
      { title: "Label", detail: "Print and apply QR labels." },
      { title: "Track", detail: "Allocate, maintain and audit." },
    ],
    benefits: ["Free Beginner plan", "No credit card required", "Scan with any phone camera"],
    faqs: [{ q: "Is There A Free Plan?", a: "Yes. The Beginner plan is free." }],
    related: ["/platform", "/features", "/pricing", "/signup"],
  },
  {
    slug: "/pricing/fair-price-guarantee",
    title: "Fair Price Guarantee",
    category: "Pricing, Plans & Conversion Pages",
    parent: "/pricing",
    audience: "Organizations outside high-income economies weighing the cost of paid plans.",
    purpose: "Explain country-based pricing by GDP per capita and let visitors look up their country's tier.",
    lead: "Paid plan pricing is planned to follow your country's GDP per capita, using World Bank data. Rates are being finalised.",
    problem: ["One Price Does Not Fit Every Economy", "The same list price weighs very differently on organizations in different countries."],
    solution: ["Pricing By Country Tier", "Countries are grouped into tiers by GDP per capita, and a country's tier sets its rate."],
    capabilities: [
      { title: "Country Lookup", detail: "Search and filter every country." },
      { title: "Tier Bands", detail: "Standard, Tier 1, Tier 2, Tier 3 and individual review." },
      { title: "World Bank Source", detail: "GDP per capita from the World Bank." },
    ],
    steps: [
      { title: "Find Your Country", detail: "Look up your tier." },
      { title: "Request Verification", detail: "Contact the team." },
      { title: "Have The Rate Applied", detail: "Once approved." },
    ],
    benefits: ["A published method", "A sourced dataset", "Individual review where data is missing"],
    faqs: [{ q: "What Are The Rates?", a: "They are being finalised and will be published on the page." }],
    related: ["/pricing", "/pricing/plan-feature-comparison", "/contact", "/signup"],
  },
];
