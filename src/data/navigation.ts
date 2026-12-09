import { PAGE_BY_SLUG, type PageEntry } from "./pages";
import { EXTENDED_PAGES } from "./extended-pages";

const EXTENDED_SLUGS = new Set(EXTENDED_PAGES.map((p) => p.slug));

/**
 * Public names for the internal `category` values in pages.ts. The data keeps
 * its own values (they drive grouping); only what visitors read changes.
 */
const CATEGORY_LABELS: Record<string, string> = {
  "Company & Main Website": "Company",
  "Platform & Product Overview": "Platform",
  "Core Features & Capabilities": "Features",
  "Tracking, Monitoring & Analytics": "Analytics",
  "Workflows, Automation & Processes": "Workflows",
  "Integrations & Connectivity": "Integrations",
  "Use Cases & Industry Applications": "Solutions",
  "Guides, Tutorials & Documentation": "Guides",
  "Resources & Playbooks": "Resources",
  "FAQs, Help & Glossary": "Help & Glossary",
  "Pricing, Plans & Conversion Pages": "Pricing & Accounts",
  "Support, Contact & Legal Pages": "Support & Legal",
  "Additional Verified Business & Role Pages": "Roles & Settings",
  "Services & Industries": "Services & Industries",
  "Customers & Proof": "Customers",
  "Content Library": "Content Library",
  "Partner Program": "Partners",
  "Vendor Program": "Vendors",
  "Affiliate Program": "Affiliates",
  "Trust & Security Centre": "Trust Centre",
  "Feedback & Complaints": "Feedback",
  "Support Centre": "Support",
  "Legal Centre": "Legal",
  "Deals & Offers": "Deals",
};

export const categoryLabel = (category: string) => CATEGORY_LABELS[category] ?? category;

/** Account and legal pages are grouped for data purposes but belong directly under Home. */
const TOP_LEVEL = /^\/(login|forgot-password|setup|privacy-policy|terms-of-service|cookie-and-storage-policy|legal-centre)(\/|$)/;

/** Hubs between Home and the page, outermost first. */
function ancestorsOf(page: PageEntry): string[] {
  const { slug, parent } = page;
  if (EXTENDED_SLUGS.has(slug)) return parent !== "/" && parent !== slug ? [parent] : [];
  if (TOP_LEVEL.test(slug)) return [];
  if (slug.startsWith("/security/")) return ["/security"];
  if (slug.startsWith("/about/")) return ["/about"];
  if (slug.startsWith("/glossary/")) return ["/faq", "/glossary"];
  return parent !== "/" && parent !== slug ? [parent] : [];
}

export function breadcrumbsFor(page: PageEntry): { label: string; href?: string }[] {
  return [
    { label: "Home", href: "/" },
    ...ancestorsOf(page).map((href) => ({ label: PAGE_BY_SLUG[href].title, href })),
    { label: page.title },
  ];
}

/**
 * The one header menu to highlight for a path. Every path maps to exactly one:
 * the menu a visitor would open to find that page.
 */
const MENU_GROUPS: Record<string, string[]> = {
  platform: ["platform", "features", "analytics"],
  learn: ["workflows", "guides", "faq", "glossary", "roles", "admin-guide", "setup", "integrations"],
  about: [
    "about", "corporate-information", "customers", "case-studies", "testimonials", "success-stories", "careers", "news",
    "media-and-press", "investors", "sustainability", "esg", "corporate-social-responsibility", "corporate-governance",
  ],
  products: [
    "our-product-family", "get-the-android-field-app", "pricing", "solutions", "industries-we-serve", "services",
    "the-magic-tracker-vs-spreadsheets-vs-cmms", "deals", "signup", "login", "register", "forgot-password", "landing-page",
  ],
  resources: ["resources", "blog", "insights", "reports", "whitepapers", "webinars", "events"],
  partners: ["partners", "vendors", "affiliates"],
  trust: [
    "security", "trust-centre", "speak-up", "legal-centre", "privacy-policy", "terms-of-service",
    "cookie-and-storage-policy",
  ],
  support: ["support", "contact", "feedback"],
};

const MENU_FOR_SEGMENT: Record<string, string> = Object.fromEntries(
  Object.entries(MENU_GROUPS).flatMap(([menu, segments]) => segments.map((segment) => [segment, menu])),
);

export function activeMenuId(pathname: string | null): string {
  const first = (pathname ?? "/").split("/").filter(Boolean)[0];
  if (!first) return "home";
  return MENU_FOR_SEGMENT[first] ?? "home";
}
