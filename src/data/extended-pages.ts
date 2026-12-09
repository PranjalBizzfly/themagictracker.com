import type { PageEntry } from "./pages";
import type { RichPageContent } from "./page-content";
import type { ExtPage } from "./extended-types";
import { GROUP_A } from "./ext/group-a";
import { GROUP_B } from "./ext/group-b";
import { GROUP_C } from "./ext/group-c";
import { GROUP_D } from "./ext/group-d";
import { GROUP_E } from "./ext/group-e";

/* Pages from the Master Website & Subdomain Architecture plan, plus pages with their own designed route. */
const EXT: readonly ExtPage[] = [...GROUP_A, ...GROUP_B, ...GROUP_C, ...GROUP_D, ...GROUP_E];

/** First page number after the original 300-page set. */
const FIRST_NUM = 301;

export const EXTENDED_PAGES: PageEntry[] = EXT.map((p, i) => ({
  num: FIRST_NUM + i,
  slug: p.slug,
  title: p.title,
  category: p.category,
  parent: p.parent,
  purpose: p.purpose,
  audience: p.audience,
  intent: "Informational",
  source: "https://themagictracker.com/",
  visual: "Page illustration",
  seoTitle: `${p.title} | The Magic Tracker`,
  metaDescription: `${p.purpose} ${p.lead.split(". ")[0].replace(/\.$/, "")}.`.slice(0, 300),
  h1: p.title,
  relatedSlugs: p.related,
}));

export const EXTENDED_CONTENT: Record<string, Partial<RichPageContent>> = Object.fromEntries(
  EXT.map((p) => [
    p.slug,
    {
      lead: p.lead,
      problemTitle: p.problem[0],
      problemBody: p.problem[1],
      solutionTitle: p.solution[0],
      solutionBody: p.solution[1],
      capabilities: p.capabilities,
      steps: p.steps.map((s, i) => ({ step: String(i + 1).padStart(2, "0"), ...s })),
      benefits: p.benefits,
      faqs: p.faqs,
    } satisfies Partial<RichPageContent>,
  ]),
);
