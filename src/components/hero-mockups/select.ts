/** Picks a mockup template name for a page. Pure data, no JSX, so it can be audited from a script. */

export type TemplateName =
  | "register" | "qr" | "handover" | "approvals" | "calendar" | "kanban" | "gauges" | "audit"
  | "depreciation" | "lifecycle" | "dashboard" | "files" | "transfer" | "report" | "timeline"
  | "permissions" | "tree" | "import" | "api" | "hub" | "email" | "mobile" | "backup" | "settings"
  | "pricing" | "compare" | "security" | "glossary" | "faq" | "ticket" | "form" | "legal"
  | "directory" | "deal" | "news";

/** Ordered rules, first match wins. Tested against the slug without its leading slash. */
const RULES: [RegExp, TemplateName][] = [
  // Explicit hubs and sections
  [/^deals/, "deal"],
  [/^glossary/, "glossary"],
  [/^faq/, "faq"],
  [/^(privacy-policy|terms-of-service|cookie-and-storage-policy)/, "legal"],
  [/^legal-centre\/(security|ai-)/, "security"],
  [/^legal-centre/, "legal"],
  [/^trust-centre/, "security"],
  [/^(speak-up|feedback)/, "form"],
  [/^support\/android/, "mobile"],
  [/^support\/browser-qr/, "qr"],
  [/^(support|contact)/, "ticket"],
  [/^(partners|vendors|affiliates)/, "directory"],
  [/^(corporate-information|corporate-information\/(careers|news|media-and-press)|careers|news|media-and-press|insights|insights\/(blog|reports|whitepapers|webinars|events)|customers|customers\/(case-studies|testimonials|success-stories))$/, "news"],
  [/^about\/(our-|mission|leadership|locations|awards)/, "news"],
  [/^(investors|services|industries-we-serve|our-product-family)$/, "dashboard"],
  [/^(corporate-information\/)?(sustainability|esg|corporate-social)/, "gauges"],
  [/^(corporate-information\/)?corporate-governance/, "approvals"],
  [/^about\/better-than|vs-spreadsheets/, "compare"],
  [/^pricing\/(plan-feature|monthly-vs)/, "compare"],
  [/^pricing|^signup/, "pricing"],
  [/^setup\//, "import"],
  [/^(login|forgot-password)/, "security"],
  [/^get-the-android/, "mobile"],
  // Security
  [/^security\/your-data/, "backup"],
  [/^security\/role-based/, "permissions"],
  [/^security\/full-audit/, "timeline"],
  [/^security/, "security"],
  // Roles and admin guide
  [/^roles/, "permissions"],
  [/^admin-guide\/(backup)/, "backup"],
  [/^admin-guide\/depreciation/, "depreciation"],
  [/^admin-guide\/(cost-approval|approval-limit)/, "approvals"],
  [/^admin-guide\/notification/, "email"],
  [/^admin-guide\/login/, "security"],
  [/^admin-guide\/system-info/, "dashboard"],
  [/^admin-guide/, "settings"],
  // Integrations
  [/^integrations\/(gmail|custom-smtp|organization-email|automated-pdf)/, "email"],
  [/^integrations\/(rest-api|api-|token|assets-endpoint|android-build|platform-admin|protected-file)/, "api"],
  [/^integrations\/android/, "mobile"],
  [/^integrations\/zero-install/, "qr"],
  [/^integrations\/excel/, "import"],
  [/^integrations\/data-portability/, "backup"],
  [/^integrations\/multi-currency/, "settings"],
  [/^integrations/, "hub"],
  // Feature and topic keywords
  [/spreadsheets-fail|right-sized/, "compare"],
  [/scheduled-pdf|report-(distribution|email)|automated-report|asset-lifecycle-reports/, "report"],
  [/technician/, "calendar"],
  [/warranty-and-repair|repair-management/, "kanban"],
  [/asset-tags-and-categories/, "tree"],
  [/qr|label|tagging|serial/, "qr"],
  [/scan/, "qr"],
  [/android|mobile-app/, "mobile"],
  [/import|mapping|migration|spreadsheet-to/, "import"],
  [/export|backup|portability/, "backup"],
  [/invoice|document|photo|warranty-letter/, "files"],
  [/warranty/, "files"],
  [/handover|assignment|allocation|check-in|joiner|offboarding|exit-clearance|hiring|leaver|provisioning/, "handover"],
  [/transfer|renting|rental|cross-org|reassignment/, "transfer"],
  [/approval|threshold-approvals|procurement|request|urgency/, "approvals"],
  [/role|permission|access|mandatory/, "permissions"],
  [/hierarch|multi-company|multi-tenant|department|location|campus|organization-model|company|sites|creating-your-organization|onboarding/, "tree"],
  [/maintenance|service|interval|calibration|hvac|technician|schedule/, "calendar"],
  [/repair|vendor|loss|damage|incident|insurance|investigation/, "kanban"],
  [/consumable|stock|spare|replenish/, "gauges"],
  [/audit|discrepanc|verification|checklist|verify/, "audit"],
  [/depreciation|valuation|book-value|gst|cost|useful-life|financial|lifecycle-costs/, "depreciation"],
  [/report|pdf/, "report"],
  [/activity|timeline|log|history|trace|tracking-and/, "timeline"],
  [/lifecycle|status|write-off|disposal|reinstat|dead|archival|written-off|end-of-life/, "lifecycle"],
  [/email|smtp|notification/, "email"],
  [/security|login|device|data-hygiene/, "security"],
  [/branding|appearance|customi[sz]|settings|configur|mandatory/, "settings"],
  [/search|filter|column|custom|bulk|register|asset-use/, "register"],
  [/api|key/, "api"],
  [/hr-|ai-|software|oauth|integration/, "hub"],
  [/dashboard|analytics|monitor|health|portfolio|overview|it-departments|facilities|manufacturing|healthcare|education|finance/, "dashboard"],
  [/compar|vs-|better|choosing/, "compare"],
];

/** When no keyword matches, fall back by hub so nothing is generic. */
const HUB_FALLBACK: Record<string, TemplateName> = {
  platform: "register",
  features: "register",
  analytics: "dashboard",
  workflows: "lifecycle",
  integrations: "hub",
  solutions: "dashboard",
  guides: "lifecycle",
  resources: "report",
  about: "news",
};

export function pickTemplate(slug: string): { name: TemplateName; via: "rule" | "hub" | "last" } {
  const s = slug.replace(/^\//, "");
  for (const [re, name] of RULES) if (re.test(s)) return { name, via: "rule" };
  const hub = HUB_FALLBACK[s.split("/")[0]];
  if (hub) return { name: hub, via: "hub" };
  return { name: "dashboard", via: "last" };
}
