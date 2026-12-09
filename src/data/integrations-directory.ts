import { PAGE_BY_SLUG } from "./pages";

/**
 * The Magic Tracker integrations directory.
 *
 * Every entry points at an existing documented page under /integrations, and its
 * name and summary come from that page, so nothing here is invented. The only
 * things added are grouping (category, kind) and search keywords.
 * Third-party brands are named in text only: no logos are shipped.
 */

export type IntegrationKind = "Built in" | "Connection" | "API" | "Optional";

export interface CategoryDef {
  id: string;
  name: string;
  blurb: string;
  /** Lucide icon name, resolved in the component. */
  icon: "scan" | "sheet" | "mail" | "code" | "users" | "sparkles" | "shield" | "activity" | "globe";
}

export const CATEGORIES: CategoryDef[] = [
  { id: "capture", name: "Capture & Mobile", blurb: "Scan labels from any phone or the Android app.", icon: "scan" },
  { id: "data", name: "Spreadsheets & Data", blurb: "Bring records in and take them out in Excel or CSV.", icon: "sheet" },
  { id: "email", name: "Email & Reports", blurb: "Send alerts and scheduled reports from your own mail setup.", icon: "mail" },
  { id: "api", name: "Developer API", blurb: "Connect internal tools and scripts over REST.", icon: "code" },
  { id: "hr", name: "HR & Workforce", blurb: "Keep joiners and leavers in step with HR systems.", icon: "users" },
  { id: "ai", name: "Optional AI", blurb: "Assisted invoice reading, always with human review.", icon: "sparkles" },
  { id: "security", name: "Sign-in & Security", blurb: "Google sign-in and protected file access.", icon: "shield" },
  { id: "monitoring", name: "Monitoring", blurb: "Software watch keys and platform endpoints.", icon: "activity" },
  { id: "locale", name: "Currency & Locale", blurb: "Prices and dates in each organization's own format.", icon: "globe" },
];

interface Meta {
  category: string;
  kind: IntegrationKind;
  keywords: string;
  /** Lower is more prominent. Only set for the ones shown as Popular. */
  popular?: number;
}

const META: Record<string, Meta> = {
  "zero-install-browser-qr-scanner": { category: "capture", kind: "Built in", keywords: "qr code camera scan phone browser label issue report", popular: 1 },
  "android-field-app-integration": { category: "capture", kind: "Built in", keywords: "android app field staff photo scanning mobile", popular: 4 },
  "android-build-endpoint": { category: "capture", kind: "API", keywords: "android release apk download mdm metadata" },
  "excel-and-csv-import-export": { category: "data", kind: "Built in", keywords: "excel csv spreadsheet import export column mapping xlsx", popular: 2 },
  "data-portability-and-backups": { category: "data", kind: "Built in", keywords: "export backup portability csv excel leave data ownership" },
  "gmail-email-integration": { category: "email", kind: "Connection", keywords: "gmail google email notifications reports workspace", popular: 3 },
  "custom-smtp-server-setup": { category: "email", kind: "Connection", keywords: "smtp mail server domain outbound email" },
  "organization-email-routing": { category: "email", kind: "Built in", keywords: "sender identity routing alerts transactional email" },
  "automated-pdf-and-excel-delivery": { category: "email", kind: "Built in", keywords: "scheduled reports pdf excel attachments email monthly" },
  "rest-api-overview": { category: "api", kind: "API", keywords: "rest api http json integrate scripts developers", popular: 5 },
  "api-keys-and-scoped-access": { category: "api", kind: "API", keywords: "api key scope revoke usage" },
  "api-authentication": { category: "api", kind: "API", keywords: "auth token login bearer" },
  "token-refresh": { category: "api", kind: "API", keywords: "refresh token session" },
  "assets-endpoint": { category: "api", kind: "API", keywords: "assets query sync records endpoint" },
  "platform-administration-api": { category: "api", kind: "API", keywords: "multi organization platform admin endpoints" },
  "api-error-codes-and-handling": { category: "api", kind: "API", keywords: "errors http status json payload" },
  "api-key-rotation-and-security": { category: "api", kind: "API", keywords: "rotate keys security monitoring" },
  "hr-and-recruitment-integration": { category: "hr", kind: "Connection", keywords: "hr recruitment joiners leavers job openings hrms sync", popular: 6 },
  "hr-sync-logs-and-troubleshooting": { category: "hr", kind: "Built in", keywords: "sync log matched records errors troubleshooting hr" },
  "optional-ai-features-openai": { category: "ai", kind: "Optional", keywords: "openai ai invoice reading review artificial intelligence" },
  "google-oauth-and-sign-in-callback": { category: "security", kind: "Connection", keywords: "google oauth sign in login callback sso" },
  "protected-file-access": { category: "security", kind: "Built in", keywords: "files photos documents private access members" },
  "software-watch-integration": { category: "monitoring", kind: "Connection", keywords: "software watch monitoring keys endpoints" },
  "multi-currency-and-locale-settings": { category: "locale", kind: "Built in", keywords: "currency locale dates format prices global" },
};

export interface DirectoryItem {
  slug: string;
  href: string;
  name: string;
  summary: string;
  audience: string;
  category: string;
  kind: IntegrationKind;
  keywords: string;
  popular: number | null;
}

export const DIRECTORY: DirectoryItem[] = Object.entries(META).flatMap(([slug, m]) => {
  const page = PAGE_BY_SLUG[`/integrations/${slug}`];
  if (!page) return []; // a missing page is dropped, never faked
  return [
    {
      slug,
      href: page.slug,
      name: page.title,
      summary: page.purpose,
      audience: page.audience,
      category: m.category,
      kind: m.kind,
      keywords: m.keywords,
      popular: m.popular ?? null,
    },
  ];
});

export const POPULAR = DIRECTORY.filter((d) => d.popular !== null).sort((a, b) => (a.popular ?? 0) - (b.popular ?? 0));

export const categoryName = (id: string) => CATEGORIES.find((c) => c.id === id)?.name ?? id;
export const categoryCount = (id: string) => DIRECTORY.filter((d) => d.category === id).length;

/** First letter for the A to Z index; digits group as "0-9". */
export const letterOf = (name: string) => (/^[a-z]/i.test(name) ? name[0].toUpperCase() : "0-9");
export const LETTERS = ["0-9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
export const hasLetter = (l: string) => DIRECTORY.some((d) => letterOf(d.name) === l);
