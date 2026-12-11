import { PAGE_BY_SLUG } from "./pages";

/** Page name for an internal link. Menus and footers show this, so link text always matches the page. */
const APP_ROUTE_NAMES: Record<string, string> = {
  "/sitemap-directory": "Explore All Pages",
  "/register": "Register",
  "/signed-out": "Signed Out",
  "/signup/check-email": "Check Email",
  "/signup/success": "Success",
};

export const pageName = (href: string): string => {
  if (href === "/") return "Home";
  if (APP_ROUTE_NAMES[href]) return APP_ROUTE_NAMES[href];
  const page = PAGE_BY_SLUG[href];
  if (!page) throw new Error(`No page at ${href}`);
  return page.title;
};

export const SITE_CONFIG = {
  name: "The Magic Tracker",
  domain: "https://themagictracker.com",
  apiDomain: "https://api.themagictracker.com",
  tagline: "Every asset your organization owns, in one place.",
  positioning: "Better than a spreadsheet, lighter than a CMMS.",
  supportEmail: "contact@themagictracker.com",
  phones: [
    { label: "Toll-Free", display: "800 1234 1234", href: "tel:80012341234" },
    { label: "Mobile", display: "+971 56 360 1234", href: "tel:+971563601234" },
  ],
  address: {
    lines: ["Floor 141, Burj Khalifa", "Downtown, Dubai, UAE"],
    poBox: "P.O. Box 191234",
  },
  legalEffectiveDate: "15 October 2026",
} as const;

export interface MegaMenuColumn {
  heading: string;
  hubHref: string;
  hubLabel: string;
  links: { label: string; href: string; desc?: string }[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  columns: MegaMenuColumn[];
}

const NAV_SOURCE: NavItem[] = [
  {
    id: "platform",
    label: "Platform",
    href: "/platform",
    columns: [
      {
        heading: "Core Modules",
        hubHref: "/platform",
        hubLabel: "All 25 Platform Pages",
        links: [
          { label: "Operations Dashboard", href: "/platform/operations-dashboard", desc: "Live KPIs, allocations & portfolio value" },
          { label: "Asset Register", href: "/platform/asset-register", desc: "Tags, serials, categories & live status" },
          { label: "Allocations", href: "/platform/asset-allocations", desc: "Handover records, returns & custody" },
          { label: "Preventive Maintenance", href: "/platform/preventive-maintenance", desc: "Recurring schedules & overdue alerts" },
          { label: "Repairs Management", href: "/platform/repairs-management", desc: "Priority queues, estimates & vendors" },
          { label: "Consumables & Thresholds", href: "/platform/consumables-tracking", desc: "Stock levels & low-stock alerts" },
        ],
      },
      {
        heading: "Lifecycle & Compliance",
        hubHref: "/features",
        hubLabel: "All 40 Feature Pages",
        links: [
          { label: "QR Label Generation", href: "/features/qr-label-generation", desc: "Single & batch printable QR labels" },
          { label: "Browser & Android Scanning", href: "/features/browser-qr-camera-scanning", desc: "Scan with any phone camera" },
          { label: "Field Audits & Cycles", href: "/platform/field-audits-and-audit-cycles", desc: "Physical verification & discrepancies" },
          { label: "Depreciation & GST Credit", href: "/platform/depreciation-and-gst-credit", desc: "Book values without formulas" },
          { label: "Loss & Damage Recovery", href: "/platform/loss-and-damage-recovery", desc: "Incidents, investigations & claims" },
          { label: "Dead Assets & Write-Offs", href: "/platform/dead-assets-and-write-offs", desc: "Retirements, disposals & reinstatements" },
        ],
      },
    ],
  },
  {
    id: "learn",
    label: "Learn",
    href: "/workflows",
    columns: [
      {
        heading: "Workflows",
        hubHref: "/workflows",
        hubLabel: "All Workflows",
        links: [
          { label: "", href: "/workflows/request-approve-and-allocate-flow", desc: "One-click approvals & instant custody" },
          { label: "", href: "/workflows/new-joiner-equipment-provisioning", desc: "Provision gear for new joiners" },
          { label: "", href: "/workflows/employee-offboarding-and-exit-clearance", desc: "Reclaim assets before departure" },
          { label: "", href: "/workflows/bulk-qr-tagging-and-rollout", desc: "Tag offices and campuses fast" },
          { label: "", href: "/workflows/physical-audit-cycle-execution", desc: "Verify assets across every site" },
        ],
      },
      {
        heading: "Guides & Reference",
        hubHref: "/guides",
        hubLabel: "All Guides",
        links: [
          { label: "", href: "/guides/quickstart-set-up-in-an-afternoon", desc: "Launch live tracking the same day" },
          { label: "", href: "/guides/importing-your-first-spreadsheet", desc: "CSV & Excel column mapping" },
          { label: "", href: "/guides/printing-and-applying-qr-labels", desc: "Single & batch label workflows" },
          { label: "", href: "/faq", desc: "Answers by topic" },
          { label: "", href: "/glossary", desc: "Plain-English terminology" },
        ],
      },
    ],
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    columns: [
      {
        heading: "Company",
        hubHref: "/about",
        hubLabel: "About Us",
        links: [
          { label: "", href: "/about/our-story", desc: "How the product came about" },
          { label: "", href: "/about/mission-and-vision", desc: "Purpose and direction" },
          { label: "", href: "/about/our-values", desc: "Principles you can see in the product" },
          { label: "", href: "/about/leadership", desc: "How leadership is introduced" },
          { label: "", href: "/about/our-team", desc: "Teams and capabilities" },
        ],
      },
      {
        heading: "Proof & Presence",
        hubHref: "/customers",
        hubLabel: "Customers",
        links: [
          { label: "", href: "/customers/case-studies", desc: "Documented rollouts" },
          { label: "", href: "/about/locations", desc: "Where to find us" },
          { label: "", href: "/about/awards-and-recognition", desc: "Recognition, stated carefully" },
          { label: "", href: "/corporate-information/careers", desc: "Working with us" },
          { label: "", href: "/corporate-information/news", desc: "Announcements" },
        ],
      },
    ],
  },
  {
    id: "products",
    label: "Products",
    href: "/our-product-family",
    columns: [
      {
        heading: "Product & Plans",
        hubHref: "/our-product-family",
        hubLabel: "Our Products",
        links: [
          { label: "", href: "/pricing", desc: "Beginner, Pro and Premium" },
          { label: "", href: "/pricing/plan-feature-comparison", desc: "Side-by-side plan comparison" },
          { label: "", href: "/get-the-android-field-app", desc: "Faster scanning & photo capture" },
          { label: "", href: "/integrations", desc: "API, email, HR sync and more" },
          { label: "", href: "/the-magic-tracker-vs-spreadsheets-vs-cmms", desc: "Where The Magic Tracker sits" },
        ],
      },
      {
        heading: "By Industry",
        hubHref: "/solutions",
        hubLabel: "All Solutions",
        links: [
          { label: "", href: "/industries-we-serve/it-departments", desc: "Laptops, monitors, warranties & onboarding" },
          { label: "", href: "/industries-we-serve/facilities-management", desc: "Furniture, HVAC, electrical & vendors" },
          { label: "", href: "/industries-we-serve/manufacturing-operations", desc: "Machinery, service history & spare parts" },
          { label: "", href: "/industries-we-serve/healthcare-organizations", desc: "Medical devices & calibration" },
          { label: "", href: "/industries-we-serve/education-and-campuses", desc: "Multi-campus classroom & lab gear" },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    href: "/resources",
    columns: [
      {
        heading: "Library",
        hubHref: "/resources",
        hubLabel: "All Resources",
        links: [
          { label: "", href: "/insights/blog", desc: "Articles and updates" },
          { label: "", href: "/insights", desc: "Perspectives on asset management" },
          { label: "", href: "/insights/reports", desc: "Research and studies" },
          { label: "", href: "/insights/whitepapers", desc: "In-depth papers" },
          { label: "", href: "/insights/webinars", desc: "Sessions and demos" },
          { label: "", href: "/insights/events", desc: "Meet the team" },
        ],
      },
      {
        heading: "Playbooks",
        hubHref: "/resources",
        hubLabel: "All Playbooks",
        links: [
          { label: "", href: "/resources/why-spreadsheets-fail-at-asset-tracking", desc: "Move beyond static trackers" },
          { label: "", href: "/resources/building-an-audit-ready-asset-register", desc: "Data hygiene & mandatory fields" },
          { label: "", href: "/customers/case-studies", desc: "Documented rollouts" },
          { label: "", href: "/customers/success-stories", desc: "Customer outcomes" },
        ],
      },
    ],
  },
  {
    id: "partners",
    label: "Partners",
    href: "/partners",
    columns: [
      {
        heading: "Programs",
        hubHref: "/partners",
        hubLabel: "Partner Program",
        links: [
          { label: "", href: "/partners/become-a-partner", desc: "Apply to partner with us" },
          { label: "", href: "/partners/find-a-partner", desc: "Find a partner near you" },
          { label: "", href: "/affiliates", desc: "Referral opportunities" },
          { label: "", href: "/affiliates/join-the-affiliate-program", desc: "Join as an affiliate" },
        ],
      },
      {
        heading: "Vendors",
        hubHref: "/vendors",
        hubLabel: "Vendor Program",
        links: [
          { label: "", href: "/vendors/become-a-vendor", desc: "Register as a supplier" },
          { label: "", href: "/vendors/vendor-requirements", desc: "Eligibility and documents" },
          { label: "", href: "/vendors/vendor-policies", desc: "Supplier standards" },
          { label: "", href: "/contact/partnership-enquiries", desc: "Send a partnership enquiry" },
        ],
      },
    ],
  },
  {
    id: "trust",
    label: "Trust",
    href: "/trust-centre",
    columns: [
      {
        heading: "Trust Centre",
        hubHref: "/trust-centre",
        hubLabel: "Trust Centre",
        links: [
          { label: "", href: "/security", desc: "Server-checked org separation & one-way hashing" },
          { label: "", href: "/trust-centre/compliance", desc: "Compliance, stated carefully" },
          { label: "", href: "/trust-centre/certifications", desc: "Certifications" },
          { label: "", href: "/trust-centre/responsible-disclosure", desc: "Report a vulnerability" },
          { label: "", href: "/speak-up", desc: "Raise a concern" },
        ],
      },
      {
        heading: "Legal & Data",
        hubHref: "/legal-centre",
        hubLabel: "Legal Centre",
        links: [
          { label: "", href: "/privacy-policy", desc: "How data is handled" },
          { label: "", href: "/terms-of-service", desc: "Terms of use" },
          { label: "", href: "/cookie-and-storage-policy", desc: "Cookies and storage" },
          { label: "", href: "/legal-centre/organization-data-isolation-policy", desc: "Organization data isolation" },
          { label: "", href: "/legal-centre/data-processing-agreement", desc: "Data processing" },
        ],
      },
    ],
  },
  {
    id: "support",
    label: "Support",
    href: "/support",
    columns: [
      {
        heading: "Get Help",
        hubHref: "/support",
        hubLabel: "Support Centre",
        links: [
          { label: "", href: "/support/help-centre", desc: "Self-service help" },
          { label: "", href: "/support/support-categories-and-ticketing", desc: "Raise a support ticket" },
          { label: "", href: "/support/android-app-installation-help", desc: "Install the Android app" },
          { label: "", href: "/support/browser-qr-scanning-compatibility", desc: "Scan from a browser" },
          { label: "", href: "/faq", desc: "Frequently asked questions" },
        ],
      },
      {
        heading: "Contact",
        hubHref: "/contact",
        hubLabel: "Contact Us",
        links: [
          { label: "", href: "/contact/contact-sales", desc: "Talk to sales" },
          { label: "", href: "/contact/media-enquiries", desc: "Press and media" },
          { label: "", href: "/contact/offices-and-locations", desc: "Offices and hours" },
          { label: "", href: "/feedback", desc: "Tell us what to improve" },
          { label: "", href: "/feedback/complaints", desc: "Formal complaints" },
        ],
      },
    ],
  },
];


/** Every label comes from the page it points to. */
export const NAV_ITEMS: NavItem[] = NAV_SOURCE.map((item) => ({
  ...item,
  columns: item.columns.map((col) => ({
    ...col,
    hubLabel: pageName(col.hubHref),
    links: col.links.map((l) => ({ ...l, label: pageName(l.href) })),
  })),
}));

export const PRICING_PLANS = [
  {
    id: "beginner",
    name: "Beginner",
    badge: "Free Forever",
    summary: "For small organizations getting started with asset tracking.",
    monthlyLabel: "Free",
    yearlyLabel: "Free",
    note: "Start without a contract or a credit card.",
    ctaLabel: "Start For Free",
    ctaHref: "/signup?plan=beginner",
    featured: false,
    features: [
      { label: "Core asset register & status tracking", included: true },
      { label: "QR label generation & browser scanning", included: true },
      { label: "CSV & Excel import and export", included: true },
      { label: "Allocations & return check-in", included: true },
      { label: "Asset audits & audit cycles", included: false },
      { label: "Scheduled PDF & Excel reports", included: false },
      { label: "Depreciation & book value tracking", included: false },
      { label: "Procurement & bulk QR export", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Most Popular",
    summary: "For growing organizations that need audits, reports and depreciation.",
    monthlyLabel: "Pro Monthly",
    yearlyLabel: "Pro Yearly",
    note: "Live plan pricing configured in workspace signup.",
    ctaLabel: "Choose Pro",
    ctaHref: "/signup?plan=pro",
    featured: true,
    features: [
      { label: "Everything in Beginner, higher limits", included: true },
      { label: "Asset audits & field verifications", included: true },
      { label: "Lifecycle & scheduled PDF/Excel reports", included: true },
      { label: "Depreciation & useful life defaults", included: true },
      { label: "Document & invoice storage", included: true },
      { label: "Advanced filters & custom columns", included: true },
      { label: "Bulk QR label export", included: false },
      { label: "Procurement workflows", included: false },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    badge: "Full Platform",
    summary: "For large operations that need every feature, with no limits.",
    monthlyLabel: "Premium Monthly",
    yearlyLabel: "Premium Yearly",
    note: "Custom enterprise terms available via contact@themagictracker.com.",
    ctaLabel: "Choose Premium",
    ctaHref: "/signup?plan=premium",
    featured: false,
    features: [
      { label: "All modules & unlimited scale", included: true },
      { label: "Asset audits, cycles & discrepancies", included: true },
      { label: "Scheduled reports with To, CC & BCC", included: true },
      { label: "Depreciation & GST input credit", included: true },
      { label: "Document vault & warranty letters", included: true },
      { label: "Advanced filters & custom columns", included: true },
      { label: "Bulk QR export & Android field app", included: true },
      { label: "Procurement, vendors & REST API", included: true },
    ],
  },
] as const;

export const COMPARISON_ROWS = [
  { capability: "Live asset status", detail: "Know whether each asset is available, allocated or in service.", us: true, sheets: false, cmms: true },
  { capability: "Built-in QR labels and scanning", detail: "Print labels and scan them with any phone camera.", us: true, sheets: false, cmms: true },
  { capability: "Recurring preventive maintenance", detail: "Recurring service, with reminders before it is due.", us: true, sheets: false, cmms: true },
  { capability: "Request and approval workflow", detail: "Requests, approvals and allocation in one flow.", us: true, sheets: false, cmms: false },
  { capability: "Depreciation and financial reports", detail: "Book values and cost reports without a formula.", us: true, sheets: false, cmms: false },
  { capability: "History of every change", detail: "See who changed what, and when.", us: true, sheets: false, cmms: true },
  { capability: "Currency and locale per organization", detail: "Prices and dates the way your organization uses them.", us: true, sheets: true, cmms: false },
  { capability: "Set up in an afternoon", detail: "Import a spreadsheet and start the same day.", us: true, sheets: true, cmms: false },
  { capability: "Free plan for small organizations", detail: "Start without a contract or a credit card.", us: true, sheets: true, cmms: false },
] as const;

export const HOMEPAGE_FAQS = [
  {
    q: "How Quickly Can My Organization Get Started?",
    a: "Most organizations are tracking assets the same day. Create your organization, import your existing list from a spreadsheet or add assets by hand, invite your colleagues and print QR labels.",
  },
  {
    q: "Can I Import My Existing Asset Data?",
    a: "Yes. Upload a CSV or Excel file and map its columns to asset tag, name, category, brand, location, purchase date, cost and your own custom fields.",
  },
  {
    q: "Does It Support QR Codes?",
    a: "Yes. Generate QR labels for single assets or in batches. Anyone can scan a label with their phone camera to see the asset or report a problem, nothing to install. For staff in the field there is also an Android app with faster scanning and photo capture.",
  },
  {
    q: "How Does Pricing Work?",
    a: "Each plan sets how many assets, users and locations you can have, and which features are included. The Beginner plan is free. You can change plans at any time from your account.",
  },
  {
    q: "How Is My Data Protected?",
    a: "Your organization's data is only ever served to members of your organization, checked on our server for every request. Passwords are stored as hashes, access follows each person's role, and every change is logged.",
  },
  {
    q: "Do You Offer Plans For Larger Organizations?",
    a: "Yes, contact us at contact@themagictracker.com and we will put together a plan that fits.",
  },
  {
    q: "What Happens If I Cancel?",
    a: "You can cancel from your account settings. Your data stays available until the end of the billing period, and you can export your records before you leave.",
  },
  {
    q: "Is There An API?",
    a: "Yes. Organizations can create API keys and connect their own systems through our REST API.",
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: pageName("/platform"), href: "/platform" },
      { label: pageName("/platform/asset-register"), href: "/platform/asset-register" },
      { label: pageName("/platform/asset-allocations"), href: "/platform/asset-allocations" },
      { label: pageName("/platform/preventive-maintenance"), href: "/platform/preventive-maintenance" },
      { label: pageName("/platform/repairs-management"), href: "/platform/repairs-management" },
      { label: pageName("/platform/field-audits-and-audit-cycles"), href: "/platform/field-audits-and-audit-cycles" },
      { label: pageName("/platform/depreciation-and-gst-credit"), href: "/platform/depreciation-and-gst-credit" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: pageName("/features"), href: "/features" },
      { label: pageName("/features/qr-label-generation"), href: "/features/qr-label-generation" },
      { label: pageName("/features/csv-and-excel-bulk-import"), href: "/features/csv-and-excel-bulk-import" },
      { label: pageName("/features/multi-step-approval-workflows"), href: "/features/multi-step-approval-workflows" },
      { label: pageName("/workflows"), href: "/workflows" },
      { label: pageName("/analytics"), href: "/analytics" },
      { label: pageName("/integrations"), href: "/integrations" },
    ],
  },
  {
    title: "Solutions & Guides",
    links: [
      { label: pageName("/industries-we-serve/it-departments"), href: "/industries-we-serve/it-departments" },
      { label: pageName("/industries-we-serve/facilities-management"), href: "/industries-we-serve/facilities-management" },
      { label: pageName("/industries-we-serve/manufacturing-operations"), href: "/industries-we-serve/manufacturing-operations" },
      { label: pageName("/industries-we-serve/healthcare-organizations"), href: "/industries-we-serve/healthcare-organizations" },
      { label: pageName("/industries-we-serve/education-and-campuses"), href: "/industries-we-serve/education-and-campuses" },
      { label: pageName("/industries-we-serve/finance-and-audit-teams"), href: "/industries-we-serve/finance-and-audit-teams" },
      { label: pageName("/guides/quickstart-set-up-in-an-afternoon"), href: "/guides/quickstart-set-up-in-an-afternoon" },
    ],
  },
  {
    title: "Company & Legal",
    links: [
      { label: pageName("/pricing"), href: "/pricing" },
      { label: pageName("/get-the-android-field-app"), href: "/get-the-android-field-app" },
      { label: pageName("/security"), href: "/security" },
      { label: pageName("/faq"), href: "/faq" },
      { label: pageName("/contact"), href: "/contact" },
      { label: pageName("/privacy-policy"), href: "/privacy-policy" },
      { label: pageName("/terms-of-service"), href: "/terms-of-service" },
      { label: pageName("/cookie-and-storage-policy"), href: "/cookie-and-storage-policy" },
    ],
  },
] as const;
