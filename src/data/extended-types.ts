/*
 * Pages added from the "Master Website & Subdomain Architecture" plan.
 * Each entry carries its own copy; extended-pages.ts turns them into
 * PageEntry rows and rich page content.
 */
export interface ExtPage {
  slug: string;
  title: string;
  /** Internal category value (see the brief); grouped hubs share one. */
  category: string;
  /** Hub slug for hubs (same as slug) and their children; "/" or a parent hub otherwise. */
  parent: string;
  audience: string;
  /** One sentence describing what the page is for (also the meta description stem). */
  purpose: string;
  lead: string;
  problem: [title: string, body: string];
  solution: [title: string, body: string];
  capabilities: { title: string; detail: string }[];
  steps: { title: string; detail: string }[];
  benefits: string[];
  faqs: { q: string; a: string }[];
  /** Slugs of existing pages worth linking to (at least three). */
  related: string[];
}
