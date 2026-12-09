"use client";

import React, { useState } from "react";
import { ThemedLogo } from "@/components/ThemedLogo";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  LifeBuoy,
  MessageSquare,
  Phone,
  QrCode,
  X,
  Smartphone,
  Wrench,
  Youtube,
} from "lucide-react";
import { SITE_CONFIG, pageName } from "@/data/site";
import { ALL_PAGES, PAGE_BY_SLUG } from "@/data/pages";

/* Every destination appears once in this footer. */

interface FooterLink {
  label: string;
  href: string;
  /* Opens in a new tab; used for the subdomain sites. */
  external?: boolean;
}

interface FooterGroup {
  title: string;
  links: readonly FooterLink[];
  hub?: FooterLink;
  /* Long lists run in two columns from sm up. */
  twoColumns?: boolean;
  /* No section page: the heading is not a link. */
  noHub?: boolean;
}

const link = (href: string): FooterLink => ({ label: pageName(href), href });
const SUB_DOMAIN = SITE_CONFIG.domain.replace("https://", "");
const SUB_NAMES: Record<string, string> = {
  account: "Account Management",
  portal: "Customer Portal",
  support: "Support Centre",
  community: "Community Forum",
  academy: "Learning Academy",
  billing: "Billing & Invoices",
  onboarding: "Onboarding Hub",
  feedback: "Feedback & Ideas",
  partners: "Partner Portal",
  vendors: "Vendor Portal",
  affiliates: "Affiliate Portal",
  resellers: "Reseller Portal",
  marketplace: "Marketplace",
  procurement: "Procurement Portal",
  developers: "Developer Hub",
  docs: "Documentation",
  api: "API Reference",
  status: "System Status",
  integrations: "Integrations Hub",
  sandbox: "Developer Sandbox",
  labs: "Product Labs",
  changelog: "Release Notes",
  careers: "Careers",
  trust: "Trust Centre",
  media: "Media & Press",
  investors: "Investor Relations",
  sustainability: "Sustainability",
};
const sub = (name: string): FooterLink => ({
  label: SUB_NAMES[name] ?? name.charAt(0).toUpperCase() + name.slice(1),
  href: `https://${name}.${SUB_DOMAIN}`,
  external: true,
});

const HIGHLIGHTS = [
  { icon: Box, title: "Asset Register", sub: "Tags, serials and live status", tag: "Track", href: "/platform/asset-register" },
  { icon: QrCode, title: "QR Labels & Scanning", sub: "Any phone camera or Android", tag: "Scan", href: "/features/qr-label-generation" },
  { icon: Wrench, title: "Preventive Maintenance", sub: "Schedules and overdue alerts", tag: "Maintain", href: "/platform/preventive-maintenance" },
  { icon: Smartphone, title: "Android App", sub: "Scan assets in the field", tag: "Mobile", href: "/get-the-android-field-app" },
] as const;

const WHY_POINTS = [
  "Every asset in one place",
  "QR labels anyone can scan",
  "Schedules & overdue alerts",
  "Organization-isolated data",
] as const;

const GUIDES: FooterGroup = {
  title: pageName("/guides"),
  links: [
    link("/guides/creating-your-organization"),
    link("/guides/importing-your-first-spreadsheet"),
    link("/guides/printing-and-applying-qr-labels"),
    link("/guides/configuring-user-roles-and-permissions"),
    link("/guides/running-your-first-field-audit"),
    link("/guides/scheduling-pdf-and-excel-reports"),
  ],
  hub: link("/guides"),
};

/* Middle zone: four columns, two groups each. */
const DIRECTORY: readonly (readonly FooterGroup[])[] = [
  [
    {
      title: pageName("/platform"),
      links: [
        link("/platform/asset-allocations"),
        link("/platform/repairs-management"),
        link("/platform/consumables-tracking"),
        link("/platform/loss-and-damage-recovery"),
        link("/platform/field-audits-and-audit-cycles"),
        link("/platform/depreciation-and-gst-credit"),
        link("/platform/procurement-requests"),
      ],
      hub: link("/platform"),
    },
    {
      title: pageName("/workflows"),
      links: [
        link("/workflows/request-approve-and-allocate-flow"),
        link("/workflows/preventive-maintenance-execution"),
        link("/workflows/start-to-finish-repair-workflow"),
        link("/workflows/physical-audit-cycle-execution"),
        link("/workflows/bulk-qr-tagging-and-rollout"),
        link("/workflows/loss-and-damage-recovery-process"),
        link("/workflows/depreciation-period-review"),
        link("/workflows/procurement-request-to-asset"),
      ],
      hub: link("/workflows"),
    },
  ],
  [
    {
      title: pageName("/features"),
      links: [
        link("/features/browser-qr-camera-scanning"),
        link("/features/batch-qr-label-printing"),
        link("/features/csv-and-excel-bulk-import"),
        link("/features/custom-asset-fields"),
        link("/features/smart-asset-search"),
        link("/features/sites-floors-and-rooms-hierarchy"),
        link("/features/written-off-asset-archival"),
      ],
      hub: link("/features"),
    },
    {
      title: pageName("/analytics"),
      links: [
        link("/analytics/asset-lifecycle-reports"),
        link("/analytics/scheduled-pdf-and-excel-reports"),
        link("/analytics/maintenance-schedule-monitoring"),
        link("/analytics/overdue-maintenance-alerts"),
        link("/analytics/asset-cost-history-tracking"),
        link("/analytics/audit-cycle-progress-tracking"),
        link("/analytics/consumable-stock-monitoring"),
        link("/analytics/qr-scan-device-and-time-logging"),
      ],
      hub: link("/analytics"),
    },
  ],
  [
    {
      title: pageName("/solutions"),
      links: [
        link("/solutions/it-onboarding-and-offboarding-gear"),
        link("/solutions/multi-location-workspace-equipment"),
        link("/solutions/multi-company-group-governance"),
        link("/solutions/departmental-consumables-control"),
        link("/solutions/distributed-field-team-audits"),
      ],
      hub: link("/solutions"),
    },
  ],
  [
    {
      title: pageName("/resources"),
      links: [
        link("/resources/why-spreadsheets-fail-at-asset-tracking"),
        link("/resources/choosing-right-sized-asset-software"),
        link("/resources/practical-guide-to-physical-asset-audits"),
        link("/resources/qr-labeling-best-practices"),
      ],
      hub: link("/resources"),
    },
    {
      title: pageName("/integrations"),
      links: [
        link("/integrations/excel-and-csv-import-export"),
        link("/integrations/custom-smtp-server-setup"),
        link("/integrations/gmail-email-integration"),
        link("/integrations/automated-pdf-and-excel-delivery"),
        link("/integrations/rest-api-overview"),
        link("/integrations/zero-install-browser-qr-scanner"),
      ],
      hub: link("/integrations"),
    },
    GUIDES,
  ],
];

/* Right rail, under the actions. These pages sit at the top level of the site, so they have no section name. */
const RAIL: readonly FooterGroup[] = [
  {
    title: "Quick Links",
    noHub: true,
    links: [
      link("/landing-page"),
      link("/our-product-family"),
      link("/services"),
      link("/security"),
      link("/glossary"),
      link("/roles"),
      link("/the-magic-tracker-vs-spreadsheets-vs-cmms"),
      link("/faq"),
      link("/login"),
      link("/signup"),
    ],
  },
];

/* Groups that join the middle columns for balance. */
const PRICING: FooterGroup = {
  title: pageName("/pricing"),
  links: [link("/pricing"), link("/pricing/plan-feature-comparison"), link("/pricing/fair-price-guarantee")],
};
const INDUSTRIES: FooterGroup = {
  title: pageName("/industries-we-serve"),
  links: [
    link("/industries-we-serve"),
    link("/industries-we-serve/it-departments"),
    link("/industries-we-serve/facilities-management"),
    link("/industries-we-serve/manufacturing-operations"),
    link("/industries-we-serve/healthcare-organizations"),
    link("/industries-we-serve/education-and-campuses"),
    link("/industries-we-serve/finance-and-audit-teams"),
  ],
};

const SUPPORT: FooterGroup = {
  title: pageName("/support"),
  links: [
    link("/support"),
    link("/support/help-centre"),
    link("/support/support-categories-and-ticketing"),
    link("/support/android-app-installation-help"),
    link("/support/browser-qr-scanning-compatibility"),
  ],
};

/* Everything else on the site map: company, programmes, trust, legal, deals and subdomains. */
const MORE: readonly FooterGroup[] = [
  {
    title: pageName("/about"),
    links: [
      link("/about"),
      link("/about/better-than-spreadsheets-lighter-than-a-cmms"),
      link("/about/separate-organization-data"),
      link("/about/our-story"),
      link("/about/mission-and-vision"),
      link("/about/our-values"),
      link("/about/leadership"),
      link("/about/our-team"),
      link("/about/locations"),
      link("/about/awards-and-recognition"),
    ],
  },
  {
    title: pageName("/customers"),
    links: [
      link("/customers"),
      link("/customers/case-studies"),
      link("/customers/testimonials"),
      link("/customers/success-stories"),
    ],
  },
  {
    title: pageName("/partners"),
    links: [
      link("/partners"),
      link("/partners/become-a-partner"),
      link("/partners/find-a-partner"),
    ],
  },
  {
    title: pageName("/affiliates"),
    links: [
      link("/affiliates"),
      link("/affiliates/join-the-affiliate-program"),
      link("/affiliates/affiliate-terms"),
    ],
  },
  {
    title: pageName("/vendors"),
    links: [
      link("/vendors"),
      link("/vendors/become-a-vendor"),
      link("/vendors/vendor-requirements"),
      link("/vendors/vendor-policies"),
    ],
  },
  {
    title: "Corporate Information",
    links: [
      link("/corporate-information/careers"),
      link("/corporate-information/news"),
      link("/corporate-information/media-and-press"),
      link("/corporate-information/investors"),
      link("/corporate-information/sustainability"),
      link("/corporate-information/esg"),
      link("/corporate-information/corporate-social-responsibility"),
      link("/corporate-information/corporate-governance"),
    ],
  },
  {
    title: pageName("/trust-centre"),
    links: [
      link("/trust-centre"),
      link("/trust-centre/compliance"),
      link("/trust-centre/certifications"),
      link("/trust-centre/responsible-disclosure"),
    ],
  },
  {
    title: pageName("/feedback"),
    links: [
      link("/feedback"),
      link("/feedback/complaints"),
    ],
  },
  {
    title: pageName("/speak-up"),
    links: [
      link("/speak-up"),
      link("/speak-up/anonymous-report"),
      link("/speak-up/ethics-concerns"),
      link("/speak-up/workplace-concerns"),
      link("/speak-up/whistleblower-reporting"),
    ],
  },
  {
    title: pageName("/contact"),
    links: [
      link("/contact"),
      link("/contact/contact-sales"),
      link("/contact/media-enquiries"),
      link("/contact/partnership-enquiries"),
      link("/contact/offices-and-locations"),
    ],
  },
  {
    title: pageName("/legal-centre"),
    links: [
      link("/legal-centre"),
      link("/legal-centre/accessibility"),
      link("/legal-centre/legal-notices"),
      link("/legal-centre/disclaimer"),
      link("/legal-centre/software-licences"),
      link("/legal-centre/data-processing-agreement"),
    ],
  },
  {
    title: pageName("/deals"),
    links: [
      link("/deals"),
      link("/deals/black-friday"),
      link("/deals/cyber-monday"),
      link("/deals/11-11-singles-day"),
      link("/deals/christmas-offers"),
      link("/deals/new-year-offers"),
      link("/deals/boxing-day"),
      link("/deals/year-end-clearance"),
      link("/deals/easter-offers"),
      link("/deals/valentines-day"),
      link("/deals/summer-sale"),
      link("/deals/back-to-business"),
      link("/deals/spring-sale"),
      link("/deals/anniversary-offers"),
      link("/deals/founders-day"),
      link("/deals/flash-sale"),
      link("/deals/lifetime-deal"),
      link("/deals/startup-and-small-business-offers"),
      link("/deals/world-productivity-day"),
      link("/deals/halloween-offers"),
      link("/deals/secret-deal"),
    ],
  },
  {
    title: "Customer Sites",
    links: ["account", "portal", "support", "community", "academy", "billing", "onboarding", "feedback"].map(sub),
  },
  {
    title: "Business Sites",
    links: ["partners", "vendors", "affiliates", "resellers", "marketplace", "procurement"].map(sub),
  },
  {
    title: "Developer Sites",
    links: ["developers", "docs", "api", "status", "integrations", "sandbox", "labs", "changelog"].map(sub),
  },
  {
    title: "Corporate Sites",
    links: ["careers", "trust", "media", "investors", "sustainability"].map(sub),
  },
];

const BOTTOM_LINKS: readonly FooterLink[] = [
  link("/privacy-policy"),
  link("/terms-of-service"),
  link("/cookie-and-storage-policy"),
  link("/sitemap-directory"),
  link("/our-product-family"),
  link("/login"),
];

/* Swap the href for each profile's real address. */
const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: Facebook, brand: "#1877f2" },
  { label: "Instagram", href: "https://www.instagram.com/", icon: Instagram, brand: "#e1306c" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin, brand: "#0a66c2" },
  { label: "X", href: "https://x.com/", icon: XMark, brand: "#3a3f4b" },
  { label: "YouTube", href: "https://www.youtube.com/", icon: Youtube, brand: "#ff0000" },
] as const;

const INSIGHTS: FooterGroup = {
  title: pageName("/insights"),
  links: [
    link("/insights"),
    link("/insights/blog"),
    link("/insights/reports"),
    link("/insights/whitepapers"),
    link("/insights/webinars"),
    link("/insights/events"),
  ],
};

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]";
const ease = "transition-colors duration-200 motion-reduce:transition-none";
const textLink = `${focusRing} ${ease} rounded hover:text-[var(--accent-deep)]`;
const headingText = "text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--text-primary)]";
/* Short accent rule sitting on a hairline, under each heading (sm and up). */
const headingRule =
  "relative border-b border-[var(--border-subtle)] pb-3 after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-8 after:bg-[var(--accent)]";

/* "All N Pages" for a hub: every page in the hub's own category. */
function hubLabel(href: string): string {
  const category = PAGE_BY_SLUG[href]?.category;
  const count = ALL_PAGES.filter((p) => p.category === category).length;
  return `All ${count} ${pageName(href)} Pages`;
}

/* An accordion below the sm breakpoint, an open column above it. */
const endButton =
  "flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 text-sm font-bold text-[var(--text-primary)] transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] active:translate-y-0 motion-reduce:transition-none";

/* The closing block: who we are, how to reach us, one clear next step. */
function FooterEnd() {
  return (
    <div className="fe-panel relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl p-6 text-center sm:p-9">
      <div aria-hidden="true" className="fe-glow" />
      <div className="relative">
        <Link href="/" className={`${focusRing} inline-flex items-center gap-2.5 rounded-lg`}>
          <ThemedLogo alwaysDark alt="The Magic Tracker logo" className="h-10 w-auto" />
          <span className="font-display text-2xl font-extrabold tracking-tight text-[var(--brand-ink)]">{SITE_CONFIG.name}</span>
        </Link>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          Asset tracking, preventive maintenance and reporting for organizations that look after equipment, with QR
          labels anyone can scan.
        </p>

        <ul className="mt-6 flex justify-center gap-3">
          {SOCIALS.map(({ label, href, icon: Icon, brand }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={{ "--brand": brand } as React.CSSProperties}
                className={`${focusRing} grid size-11 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-[transform,background-color,border-color,color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white hover:shadow-[0_12px_24px_-8px_var(--brand)] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
              >
                <Icon aria-hidden="true" className="size-[18px]" />
              </a>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-semibold text-[var(--text-primary)]">
          {["Free Beginner plan", "No credit card required", "Scan with any phone camera"].map((point) => (
            <li key={point} className="inline-flex items-center gap-1.5">
              <CheckCircle2 aria-hidden="true" className="size-4 text-[var(--accent)]" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link href="/contact/contact-sales" className={`${focusRing} ${endButton}`}>
            <MessageSquare aria-hidden="true" className="size-4 text-[var(--accent)]" />
            {pageName("/contact/contact-sales")}
          </Link>
          <Link href="/support/help-centre" className={`${focusRing} ${endButton}`}>
            <LifeBuoy aria-hidden="true" className="size-4 text-[var(--accent)]" />
            {pageName("/support/help-centre")}
          </Link>
        </div>

        <Link
          href="/signup"
          className={`${focusRing} group mt-3 flex min-h-14 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#075957] to-[#0b7a76] text-sm font-extrabold uppercase tracking-wider text-white shadow-[0_18px_34px_-14px_rgba(11,122,118,0.8)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_40px_-14px_rgba(11,122,118,0.95)] active:translate-y-0 motion-reduce:transition-none`}
        >
          Get Started Free
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
        </Link>
      </div>
    </div>
  );
}

/* Phones only: Call, Enquire and a close button pinned to the bottom edge. */
function MobileActionBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/95 px-3 py-2.5 backdrop-blur md:hidden">
      <Link href="/support/help-centre" className={`${focusRing} inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-main)] px-4 text-sm font-bold text-[var(--text-primary)]`}>
        <Phone aria-hidden="true" className="size-4 text-[var(--accent)]" />
        Help
      </Link>
      <Link
        href="/contact/contact-sales"
        className={`${focusRing} inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#075957] to-[#0b7a76] px-4 text-sm font-extrabold text-white shadow-[0_10px_22px_-10px_rgba(11,122,118,0.9)]`}
      >
        <MessageSquare aria-hidden="true" className="size-4" />
        Enquire Now
      </Link>
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close this bar"
        className={`${focusRing} grid size-11 shrink-0 place-items-center rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)]`}
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

function LinkGroup({ group }: { group: FooterGroup }) {
  const [open, setOpen] = useState(false);
  const id = `footer-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const first = group.links[0];
  const titleHref = group.hub?.href ?? (group.noHub || first.external ? undefined : first.href);

  return (
    <div className="border-b border-[var(--border-subtle)] sm:border-0">
      <h2 className={headingText}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className={`${focusRing} flex min-h-12 w-full items-center justify-between rounded font-extrabold uppercase tracking-[0.12em] sm:hidden`}
        >
          {group.title}
          <ChevronDown
            aria-hidden="true"
            className={`size-4 text-[var(--text-muted)] transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
        {titleHref ? (
          <Link href={titleHref} className={`${focusRing} hidden transition-colors hover:text-[var(--accent)] sm:block ${headingRule}`}>
            {group.title}
          </Link>
        ) : (
          <span className={`hidden sm:block ${headingRule}`}>{group.title}</span>
        )}
      </h2>

      <div id={id} className={`pb-4 sm:block sm:pb-0 sm:pt-4 ${open ? "block" : "hidden"}`}>
        <ul>
          {group.links.map((item) => (
            <li key={item.href}>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${textLink} block break-words py-2 text-sm leading-5 transition-[color,transform] hover:translate-x-1 motion-reduce:hover:translate-x-0 sm:py-[5px]`}
                >
                  {item.label}
                </a>
              ) : (
                <Link href={item.href} className={`${textLink} block py-2 text-sm leading-5 transition-[color,transform] hover:translate-x-1 motion-reduce:hover:translate-x-0 sm:py-[5px]`}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        {group.hub && (
          <Link
            href={group.hub.href}
            aria-label={`${hubLabel(group.hub.href)} in ${group.title}`}
            className={`${focusRing} ${ease} mt-3 inline-flex items-center rounded-full border border-[var(--accent)]/45 px-3.5 py-1.5 text-xs font-bold text-[var(--accent-deep)] hover:bg-[var(--accent-soft)]`}
          >
            {hubLabel(group.hub.href)}
          </Link>
        )}
      </div>
    </div>
  );
}

/* Brand marks drawn as simple vectors so no image files are needed. */
function XMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
    </svg>
  );
}

const badge = "grid h-8 w-[50px] place-items-center overflow-hidden rounded-md bg-white";

function PaymentBadges() {
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
      <li className={badge} title="Mastercard">
        <svg viewBox="0 0 50 32" role="img" aria-label="Mastercard" className="h-full w-full">
          <circle cx="20" cy="16" r="9" fill="#eb001b" />
          <circle cx="30" cy="16" r="9" fill="#f79e1b" />
          <path d="M25 8.6a9 9 0 0 1 0 14.8 9 9 0 0 1 0-14.8Z" fill="#ff5f00" />
        </svg>
      </li>
      <li className={badge} title="Maestro">
        <svg viewBox="0 0 50 32" role="img" aria-label="Maestro" className="h-full w-full">
          <circle cx="20" cy="16" r="9" fill="#0099df" />
          <circle cx="30" cy="16" r="9" fill="#eb001b" />
          <path d="M25 8.6a9 9 0 0 1 0 14.8 9 9 0 0 1 0-14.8Z" fill="#6c6bbd" />
        </svg>
      </li>
      <li className={badge} title="Diners Club">
        <svg viewBox="0 0 50 32" role="img" aria-label="Diners Club" className="h-full w-full">
          <circle cx="25" cy="16" r="10" fill="none" stroke="#0079be" strokeWidth="3" />
          <path d="M25 9v14M20.5 16h9" stroke="#0079be" strokeWidth="2.4" />
        </svg>
      </li>
      <li className={badge} title="PayPal">
        <svg viewBox="0 0 50 32" role="img" aria-label="PayPal" className="h-full w-full">
          <path d="M20 7h7.5c3.3 0 5 1.8 4.5 4.7-.6 3.5-3 5.1-6.4 5.1h-2l-.9 5.7H17L20 7Z" fill="#003087" />
          <path d="M23.5 9.5h6c2.7 0 4 1.5 3.5 4-.6 3-2.7 4.4-5.6 4.4h-1.8l-.8 5H20l3.5-13.4Z" fill="#009cde" opacity=".9" />
        </svg>
      </li>
      <li className={`${badge} !bg-[#016fd0]`} title="American Express">
        <svg viewBox="0 0 50 32" role="img" aria-label="American Express" className="h-full w-full">
          <text x="25" y="14" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">AMERICAN</text>
          <text x="25" y="23" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">EXPRESS</text>
        </svg>
      </li>
      <li className={badge} title="Visa">
        <svg viewBox="0 0 50 32" role="img" aria-label="Visa" className="h-full w-full">
          <text x="25" y="21" textAnchor="middle" fontSize="15" fontWeight="900" fontStyle="italic" fill="#1a1f71" fontFamily="Arial, sans-serif">VISA</text>
        </svg>
      </li>
    </ul>
  );
}

export function Footer() {
  /* The directory below the main grid: each group goes to the shortest column, so the five end level. */
  const moreColumns: FooterGroup[][] = Array.from({ length: 5 }, () => []);
  const moreHeights = [0, 0, 0, 0, 0];
  /* Longest groups are placed first, then each column is put back in page order; the longest ends up on the right. */
  const bySize = [...MORE].sort((x, y) => y.links.length - x.links.length);
  for (const group of bySize) {
    const col = moreHeights.indexOf(Math.min(...moreHeights));
    moreColumns[col].push(group);
    moreHeights[col] += group.links.length + 3;
  }
  moreColumns.forEach((col) => col.sort((x, y) => MORE.indexOf(x) - MORE.indexOf(y)));
  moreColumns.reverse();
  const railGroups = RAIL;
  /* Balance: these groups join the middle columns so all three areas end together. */
  const extras: FooterGroup[][] = [[PRICING], [SUPPORT], [INDUSTRIES, INSIGHTS], []];
  
  return (
    <footer aria-label="Master footer" className="site-footer text-[var(--text-secondary)]">
      {/* Tagline tab hanging from the top edge */}
      <div className="flex w-full justify-center">
        <p className="rounded-b-2xl bg-[var(--acc-fill)] px-8 py-2.5 text-center text-sm font-bold italic text-[var(--acc-fill-fg)] shadow-[var(--shadow-card-hover)]">
          Every Asset. One Place. Total Control.
        </p>
      </div>

      <div className="w-full px-5 sm:px-8 lg:px-12 2xl:px-20">
        {/* Upper area: brand rail, directory, action rail */}
        <div className="grid grid-cols-1 gap-y-6 pb-10 pt-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:py-14 xl:grid-cols-[22rem_minmax(0,1fr)_16.5rem]">
          {/* Brand rail */}
          <div className="space-y-7 lg:border-r lg:border-[var(--border-subtle)] lg:pr-9">
            <div className="space-y-5">
              <Link href="/" className={`${focusRing} inline-flex items-center gap-2.5 rounded-lg`}>
                <ThemedLogo alwaysDark alt="The Magic Tracker logo" className="h-8 w-auto" />
                <span className="font-display text-xl font-extrabold tracking-tight text-[var(--brand-ink)]">
                  {SITE_CONFIG.name}
                </span>
              </Link>
              <p className="font-display text-lg font-medium leading-snug text-[var(--text-primary)]">
                Know where every asset is, <span className="text-gradient">and what it needs next.</span> Asset
                tracking, preventive maintenance and reporting for organizations that look after equipment.
              </p>
            </div>

            <div>
              <h2 className={`${headingText} mb-4`}>Follow Us</h2>
              <ul className="flex flex-wrap gap-3">
                {SOCIALS.map(({ label, href, icon: Icon, brand }) => (
                  <li key={label} className="relative">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      style={{ "--brand": brand } as React.CSSProperties}
                      className={`${focusRing} group grid size-11 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-[transform,background-color,border-color,color,box-shadow] duration-200 hover:-translate-y-1.5 hover:scale-110 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white hover:shadow-[0_12px_26px_-8px_var(--brand)] focus-visible:-translate-y-1.5 focus-visible:border-[var(--brand)] focus-visible:bg-[var(--brand)] focus-visible:text-white active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100`}
                    >
                      <Icon aria-hidden="true" className="size-[18px] transition-transform duration-200 group-hover:rotate-[-8deg] group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:rotate-0" />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-[var(--brand)] px-2 py-1 text-xs font-bold text-white opacity-0 shadow-lg transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                      >
                        {label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="space-y-3">
              {HIGHLIGHTS.map((item) => (
                <li key={item.href}>
                  <div
                    className={`${ease} group relative flex items-center gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 hover:border-[var(--accent)]/60`}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                      <item.icon aria-hidden="true" className="size-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <Link
                        href={item.href}
                        className={`${focusRing} block rounded text-sm font-bold leading-snug text-[var(--text-primary)] after:absolute after:inset-0 after:rounded-xl`}
                      >
                        {pageName(item.href)}
                      </Link>
                      <span className="block text-xs leading-snug text-[var(--text-muted)]">{item.sub}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent-deep)]">
                      {item.tag}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <Link href="/about/awards-and-recognition" className="fx-recog">
              <span className="fx-recog-ico" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.5 14.2 7 22l5-3 5 3-1.5-7.8" /></svg>
              </span>
              <span className="fx-recog-txt">
                <small>Recognition</small>
                <b>View Our Recognition</b>
              </span>
            </Link>

            <div className="border-y border-[var(--border-subtle)] py-5">
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className={`${textLink} inline-flex items-center gap-3 text-[15px] font-medium text-[var(--text-primary)]`}
              >
                <Mail aria-hidden="true" className="size-[18px] text-[var(--accent-deep)]" />
                {SITE_CONFIG.supportEmail}
              </a>
            </div>

          </div>

          {/* Directory */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-1 content-start gap-y-0 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 md:grid-cols-4 lg:grid-cols-2 lg:pl-9 xl:grid-cols-4 xl:pr-9"
          >
            {DIRECTORY.map((column, ci) => (
              <div key={column[0].title} className="sm:space-y-10">
                {[...column, ...extras[ci]].map((group) => (
                  <LinkGroup key={group.title} group={group} />
                ))}
              </div>
            ))}
          </nav>

          {/* Action rail */}
          <div className="grid content-start gap-6 sm:grid-cols-2 lg:col-span-2 lg:border-t lg:border-[var(--border-subtle)] lg:pt-9 xl:col-span-1 xl:grid-cols-1 xl:border-l xl:border-t-0 xl:pl-9 xl:pt-0">
            <div className="space-y-3 sm:col-span-2 xl:col-span-1">
              <h2 className={`${headingText} ${headingRule} mb-4`}>Why Magic Tracker</h2>
              <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                {WHY_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-3 text-sm font-bold leading-5 text-[var(--text-primary)]"
                  >
                    <CheckCircle2 aria-hidden="true" className="size-[18px] shrink-0 text-[var(--accent-deep)]" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact/contact-sales"
                className={`${focusRing} ${ease} flex h-12 items-center justify-center gap-2.5 rounded-full border border-[var(--border-strong)] text-sm font-bold text-[var(--text-primary)] hover:border-[var(--accent)]`}
              >
                <span aria-hidden="true" className="size-2 rounded-full bg-[var(--accent)]" />
                Talk To Sales
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/login"
                className={`${focusRing} flex h-14 items-center justify-between rounded-full bg-gradient-to-r from-[#075957] to-[#0b7a76] px-7 text-sm font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_-12px_rgba(17,173,165,0.7)] transition-[filter,transform] duration-200 hover:-translate-y-0.5 hover:brightness-110 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
              >
                {pageName("/login")}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            {railGroups.map((group) => (
              <LinkGroup key={group.title} group={group} />
            ))}
          </div>
        </div>

        {/* Full directory: every other page, five columns */}
        <nav
          aria-label="More pages"
          className="grid grid-cols-1 gap-x-10 border-t border-[var(--border-subtle)] pb-12 pt-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
        >
          {moreColumns.map((column, i) => (
            <div key={i} className="sm:space-y-10">
              {column.map((group) => (
                <LinkGroup key={group.title} group={group} />
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="w-full md:hidden border-t border-[var(--border-subtle)] px-5 pt-10 sm:px-8 lg:px-12 2xl:px-20">
        <FooterEnd />
      </div>

      {/* Bottom bars */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-main)] text-sm text-[var(--text-muted)]">
        <div className="flex w-full flex-col items-center gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:justify-between lg:px-12 2xl:px-20">
          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            {BOTTOM_LINKS.map((item, i) => (
              <li key={item.href} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-[var(--text-muted)]/60" />}
                <Link href={item.href} className={`${textLink} block whitespace-nowrap py-1 text-[var(--text-secondary)]`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-center gap-4 lg:pr-14">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              We Accept
            </span>
            <PaymentBadges />
          </div>
        </div>
        <div
          data-footer-bar=""
          className="border-t border-[var(--border-subtle)] px-4 pb-20 pt-5 text-center md:pb-5"
        >
          <p>
            © 2026 {SITE_CONFIG.name}. All Rights Reserved.{" "}
            <span className="whitespace-nowrap font-semibold text-[var(--text-primary)] sm:ml-3">
              Made With{" "}
              <a
                href="https://mengo.si/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${focusRing} rounded text-[var(--accent-deep)] underline underline-offset-4`}
              >
                mengo.si
              </a>
            </span>
          </p>
        </div>
      </div>
      <MobileActionBar />
    </footer>
  );
}
