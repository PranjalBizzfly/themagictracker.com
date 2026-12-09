# BUILD-INTEGRATIONS-DIRECTORY.md

**Task for Claude:** Read this whole file, then build the Integrations Directory page described below inside the current website's project. Build everything in it. Do not commit, push or deploy unless asked.

The page follows the structure of https://zapier.com/apps (category page layout), but every name, category, description and link must come from **this website's own content**. Do not copy Zapier's logos, colours, wording or assets. Use this site's own theme.

---

## 0. Rules that override everything

1. **Never invent facts.** List only integrations, connections, APIs and features that this site's pages or code actually describe. If the site documents no Slack connector, Slack is not listed. A short list that is true beats a long one that is not.
2. **No fake logos.** Use real brand logo files only if they already exist in the project. Otherwise use the site's icon library (for example Lucide) as the tile icon. Name third-party brands in text only. Never draw or imitate a brand mark.
3. **Do not claim "Live".** Use a type label that the site's content supports (for example Built in, Connection, API, Optional). Add a "Live / Planned" status only if the owner confirms it.
4. **Reuse before you build.** If the site already has detail pages for its integrations, link to them. Do not create thin or duplicate pages, and do not invent triggers, actions, OAuth flows or setup steps.
5. **Do not break anything.** Keep existing routes, the footer, the header and the theme working. Use the site's existing design tokens, fonts, buttons and card styles.
6. **Add no new dependency** unless it is unavoidable. Ask first.
7. **Ask the owner only what the code cannot answer.** Otherwise take the safe default and say so in the report.

---

## 1. Study the site first (before writing code)

1. Read `AGENTS.md` / `CLAUDE.md` / README. If the framework docs say the version has breaking changes, read the relevant guide first.
2. Find the stack: framework and router, styling method, icon library, how pages are registered (a page registry, CMS, MDX, plain routes), and how the sitemap is built.
3. List every page or module that describes a connection to something outside the product: imports and exports, email, calendars, payments, sign-in providers, HR or CRM sync, webhooks, a public API, mobile apps, optional AI features. Each of these is a candidate entry.
4. Check whether an integrations route already exists. If it does, **upgrade that route in place**. Do not add a second one. If none exists, choose the route: `/integrations` (preferred), `/apps` or `/apps-directory`. Add redirects from the unused names to the chosen one.
5. Read the landing page and footer so the new page matches their wording and look.

Write down (in your report, not in the page) the evidence for each entry: the file or page it came from.

---

## 2. Data layer (one file, the only place content lives)

Create `src/data/integrations-directory.ts` (adapt the path to the project's conventions).

```ts
export type IntegrationKind = string; // 3–5 labels taken from this product, e.g. "Built in" | "Connection" | "API" | "Optional"

export interface CategoryDef {
  id: string;            // url-safe
  name: string;          // product-specific, e.g. "Email & Reports"
  blurb: string;         // one line
  icon: string;          // key into the icon map
}

interface Meta {
  category: string;      // CategoryDef.id
  kind: IntegrationKind;
  keywords: string;      // lower-case search words (brand names, synonyms, use cases)
  popular?: number;      // 1 = most prominent; set on about 4–8 entries
}

export interface DirectoryItem {
  slug: string; href: string; name: string; summary: string;
  audience: string; category: string; kind: IntegrationKind;
  keywords: string; popular: number | null;
}
```

Rules for the data:

- **Source of truth:** if the site has a page registry, build `DIRECTORY` from it: `name` = page title, `summary` = page purpose or description, `href` = page route. Add only grouping (`category`, `kind`, `keywords`, `popular`) in a `META` map keyed by slug. **Drop any entry whose page is missing. Never fake one.**
- If the site has no pages for its integrations, create a typed list with a `source` field (the page or file that proves it). Ask the owner to confirm before listing anything unproven.
- **Categories:** 5–10, named for this product. Do not add a category that has no entries. Examples only (pick what fits): Capture & Mobile, Spreadsheets & Data, Email & Reports, Developer API, HR & Workforce, Optional AI, Sign-in & Security, Monitoring, Currency & Locale. A CRM site would instead have Email & Calendar, Marketing, Payments and so on.
- Every `summary` must be unique and specific to this product. No generic text.
- Export helpers: `POPULAR` (sorted by `popular`), `categoryName(id)`, `categoryCount(id)`, `letterOf(name)` (A–Z, digits grouped as `"0-9"`), `LETTERS` (`["0-9", A…Z]`), `hasLetter(l)`.

---

## 3. The page: layout, top to bottom

Route file: `app/<route>/page.tsx` (server component) holding metadata, JSON-LD, breadcrumb, title and intro. It renders one client component, `IntegrationsDirectory`, which holds all the interactive parts.

1. **Breadcrumb**: Home › Integrations (reuse the site's breadcrumb component).
2. **Title and intro**: `H1` "<Product name> Integrations" plus a two-line intro written from this site's content. Show the real count (`DIRECTORY.length`).
3. **Search bar**: large, with a search icon and a clear (✕) button. Placeholder lists 3–4 real examples from this product ("Search integrations: Gmail, API, Excel…").
4. **Type tabs with counts**: "All" plus one tab per `kind`. The counts follow the current search, category and letter filter. Horizontally scrollable on phones.
5. **Two columns** (sidebar 15rem, results fill the rest):
   - **Sidebar** (sticky on desktop):
     - "Sort Integrations By" as radio buttons: Most Popular, A to Z, Category.
     - "Categories": "All Integrations" first, then each category with its count. The active one is highlighted. On phones the list becomes a horizontal scroll row.
   - **Results**:
     - Heading: the active category, or "Integrations starting with G", or "All integrations".
     - Count line (`aria-live="polite"`): `1 - 12 of 24 integrations by most popular`.
     - "Clear filters" button, shown only when something is filtered.
     - **Card grid** (1 column, 2 from the xl breakpoint). Each card is one full-card link to the detail page: a 64px rounded icon tile, name (highlighted where the search matches), a type badge, the full description, and the category as small muted text. Hover: border and title colour change. Nothing else.
     - **"Load more (N left)"** adds 12 at a time. No numbered pages.
     - **Empty state**: message, tip words that work, and a "Clear filters" button.
6. **"Looking for something else?"**: heading plus a four-cell bordered strip, each cell with an icon, title, one line and a link:
   - Request an integration → the site's contact page
   - Build on the API → the site's API page (or "See what the product does" if there is no API)
   - See what the product does → the features page
   - Learn more → the guides or docs page
   Use only routes that exist. Replace a cell if its target does not exist.
7. **"Integrations by title"**: a centred row of `0-9, A…Z`. Letters with entries are buttons that filter the results and scroll to them (press again to clear). Letters without entries are greyed out and not clickable.
8. **Three link lists with "Show more"** (first 5 shown, toggle shows all):
   - **Top searches**: terms such as "Email integrations". Clicking sets the search box. **Offer only terms that return at least one result**, checked in code.
   - **Popular integrations**: the `POPULAR` list, linking to detail pages.
   - **Top integrations by category**: each category, which sets the category filter.
9. The site footer follows unchanged.

Do **not** build these (Zapier has them, this site has no content for them): Featured card, Trending list, Premium/Beta sort, partner banner, "For agents" list, social icons. Skip them unless the site really has the content.

---

## 4. Behaviour

- **Search** is live as you type, with no reload. It matches name, summary, category, keywords, audience and type. Every word typed must match (AND). Rank: name match 5, category or keyword match 3, other 1. Escape clears the box.
- **Suggestions**: up to 5 results in a dropdown under the box while it is focused. Each links straight to its detail page.
- **Highlighting**: matched words are wrapped in `<mark>` using the site's accent-soft colour. Escape regex characters in the query.
- **Filters combine**: search + category + letter + type tab. Changing any filter resets the "Load more" count to 12.
- **Shareable URLs**: keep `?q=`, `?category=` and `?letter=` in the address with `history.replaceState`. Read them once on mount (validate `category` against the list and `letter` against `^([A-Z]|0-9)$`).
- **Sort**: Most Popular uses `popular` then name. A to Z uses name. Category groups by category name, then name. While searching, relevance comes first.
- **Link lists** (Top searches, Categories) set state directly instead of navigating, because the page is already open. Then scroll to the results.
- **Accessibility**: labelled search input, `role="search"`, `role="tablist"` on the tabs with `aria-selected`, `aria-pressed` on toggle buttons, `aria-current` on the active category, visible focus rings, all targets at least 36–44px tall, contrast that passes in light and dark, and respect `prefers-reduced-motion`.
- **Responsive**: mobile first. The sidebar becomes a horizontal scroll row under the large breakpoint. No horizontal page scroll at 360px.
- **States**: handle empty results. There is no network fetch, so no loading or error state is needed. If you add one later, add all three.

---

## 5. SEO and connections

- Unique `<title>` and meta description built from the real count and real examples.
- Canonical URL, Open Graph title, description and URL.
- JSON-LD `@graph`: `BreadcrumbList` and `CollectionPage` with an `ItemList` of every integration (name and absolute URL).
- Make sure the route is in the sitemap.
- **Footer link**: add one link named "App Integrations" (or "Integrations") to the site's footer and to the landing page footer bottom row. Do not remove or reorder the existing links. If the footer already links to the route, leave it.
- Add redirects from the unused names (`/apps`, `/apps-directory`) to the chosen route.
- Link back to the directory from the existing integration detail pages if the site has a related-links component.

---

## 6. Do not do

- No new framework, state library or UI kit.
- No fake logos, fake counts, fake "trusted by" lines, fake reviews or fake "Live" badges.
- No placeholder or lorem text. No dead buttons or links. Every link must go to a route that exists.
- No thin SEO pages (for example one page per letter or per category). Filtering is client-side.
- No merging of this site's content with another product's.

---

## 7. Verify before reporting (run, do not assume)

1. Type check, lint and production build all pass.
2. Open the page in a real browser at 360px, 768px and 1280px, in light and dark mode, and check the console for errors. If you cannot open a browser, **say so plainly** and list what is unchecked.
3. Test: type a word and see highlight and suggestions; clear it; click each category, each type tab and each sort option; click a letter, then click it again; press "Load more" until it disappears; search for nonsense and see the empty state; reload a `?q=…&category=…` link.
4. Click a card, a suggestion, a strip cell and every footer link, and confirm each lands on a real page (HTTP 200 and the right content).
5. Check the served HTML for the title, canonical, JSON-LD and breadcrumb.
6. Confirm the existing landing page, footer and header are unchanged apart from the one added link.

---

## 8. Final report (plain words)

Give:

- The route used, and the files created and changed.
- How many integrations are listed, and where each one came from.
- What you left out because the site has no content for it.
- What you could not verify (browser, devices) and what the owner must confirm (type labels, any "Live" status, missing logos).
- Confirm that nothing was committed, pushed or deployed.

---

## Reference implementation

This was first built in the project `themagictracker.com`. If you have access to it, copy its structure and adapt the content:

- `src/data/integrations-directory.ts`: categories, `META`, helpers
- `src/components/IntegrationsDirectory.tsx`: the whole client component
- `src/app/integrations/page.tsx`: metadata, JSON-LD, breadcrumb, title

Copy the structure, never the content. Every name, summary, category and keyword must be rewritten for the new site.
