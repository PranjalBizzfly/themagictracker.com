"use client";

/* Fair Price Guarantee: country-based pricing policy and the searchable discount-per-country table.
   Every rate and figure comes from src/data/fair-price.ts. */

import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/MotionPrimitives";
import { TypedText } from "@/components/TypedText";
import { Parallax, Tilt } from "@/components/fx/Tilt";
import { COUNTRIES, DISCOUNTS_APPROVED, GDP_SOURCE, TIERS, tierById, type CountryRow, type TierId } from "@/data/fair-price";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const TBC = "Rate To Be Confirmed";

const Icon = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const GLOBE = "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20";
const SHIELD = "M9 12l2 2 4-4M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z";

function Heading({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <Reveal variant="group" className="fp-head">
      <span className="eyebrow-pill"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </Reveal>
  );
}

const HOW = [
  { icon: GLOBE, title: "Based On Your Primary Country", body: "Pricing follows the country where your organization is registered and mainly operates, not where one person happens to log in from." },
  { icon: "M3 3v18h18M7 15l4-4 3 3 5-6", title: "Linked To GDP Per Capita", body: "Each country is placed in a tier using its GDP per capita from the World Bank. The lower the figure, the larger the reduction will be." },
  { icon: SHIELD, title: "Verified Before It Applies", body: "A country rate applies only after we check your organization's details. Nothing changes on your account until that check is done." },
];

/* Draft rules: a business policy the owner must approve (and have reviewed legally) before publishing. */
const RULES = [
  { icon: GLOBE, title: "Eligible Countries", body: "Every country in the table can apply. Countries without current GDP data are reviewed individually rather than left out." },
  { icon: "M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4", title: "Business Size", body: "Intended for small and mid-sized organizations, schools and non-profits. Large enterprises and subsidiaries of multinational groups pay list price." },
  { icon: SHIELD, title: "Country Verification", body: "We confirm your primary country from registration, tax or billing records. A VPN, a virtual office or one team member abroad does not change your tier." },
  { icon: "M2 7h20v12H2zM2 11h20M6 15h4", title: "Billing And Payment", body: "The billing address and payment method must match the verified country. Prices are charged in the plan currency shown at checkout." },
  { icon: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4", title: "Monthly And Annual Billing", body: "An approved rate applies to the paid plans (Pro and Premium) on monthly and yearly billing. The Beginner plan is already free." },
  { icon: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", title: "Validity And Changes", body: "Rates are reviewed when the World Bank updates its data. If your tier changes, the new rate applies from your next renewal, never mid-term." },
  { icon: "M9 9l6 6M15 9h.01M9 15h.01M20 12l-8 8-9-9V3h8z", title: "Combining Offers", body: "A country rate cannot be combined with other promotions or coupons. Where more than one applies, the single largest reduction is used." },
  { icon: "M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z", title: "Fair Use", body: "A rate obtained with inaccurate details may be withdrawn. We will tell you first and give you the chance to correct them." },
];

const STEPS = [
  { title: "Choose A Paid Plan", body: "Pick Pro or Premium on the pricing page." },
  { title: "Find Your Primary Country", body: "Look your country up in the table below to see its tier." },
  { title: "Gather Your Business Details", body: "Have your registered name, country and website ready." },
  { title: "Contact Us To Request Verification", body: "Send the details through the contact page." },
  { title: "Receive Our Confirmation", body: "We reply to confirm your tier and the rate that applies." },
  { title: "Have The Rate Applied", body: "Once approved, the rate is applied to your subscription." },
];

const tierRate = (id: TierId) => {
  const t = tierById(id);
  if (id === "review") return "Case by case";
  if (t.discount === 0) return "List price";
  return DISCOUNTS_APPROVED && t.discount != null ? `${t.discount}% off` : TBC;
};
const rowRate = (c: CountryRow) => {
  const d = tierById(c.tier).discount;
  if (c.tier === "review") return "Reviewed individually";
  if (d === 0) return "0%";
  return DISCOUNTS_APPROVED && d != null ? `${d}%` : TBC;
};

type SortKey = "name" | "code" | "gdp" | "discount";
type SortState = { key: SortKey; dir: 1 | -1 };

function Th({ k, sort, onSort, children }: { k: SortKey; sort: SortState; onSort: (k: SortKey) => void; children: ReactNode }) {
  const active = sort.key === k;
  return (
    <th scope="col" aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
      <button type="button" className="fp-sort" data-active={active} onClick={() => onSort(k)}>
        {children}<span aria-hidden="true">{active ? (sort.dir === 1 ? "↑" : "↓") : "↕"}</span>
      </button>
    </th>
  );
}

function DiscountTable() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("all");
  const [tier, setTier] = useState<"all" | TierId>("all");
  const [sort, setSort] = useState<SortState>({ key: "gdp", dir: 1 });
  const query = useDeferredValue(q.trim().toLowerCase());
  const regions = useMemo(() => [...new Set(COUNTRIES.map((c) => c.region))].sort(), []);

  const rows = useMemo(() => {
    const list = COUNTRIES.filter((c) => (region === "all" || c.region === region) && (tier === "all" || c.tier === tier) && (!query || c.name.toLowerCase().includes(query) || c.code3.toLowerCase() === query || c.code.toLowerCase() === query));
    // The discount column sorts by tier position: rates are not decided yet, so tier order is the honest order.
    const tierPos = (c: CountryRow) => TIERS.findIndex((t) => t.id === c.tier);
    const val = (c: CountryRow): string | number | null => (sort.key === "name" ? c.name : sort.key === "code" ? c.code3 : sort.key === "gdp" ? c.gdpPerCapita : tierPos(c));
    return [...list].sort((a, b) => {
      const x = val(a), y = val(b);
      if (x == null || y == null) return x == null && y == null ? a.name.localeCompare(b.name) : x == null ? 1 : -1;
      const r = typeof x === "string" ? x.localeCompare(y as string) : x - (y as number);
      return (r || a.name.localeCompare(b.name)) * sort.dir;
    });
  }, [query, region, tier, sort]);

  const sortBy = (key: SortKey) => setSort((s) => ({ key, dir: s.key === key ? ((-s.dir) as 1 | -1) : 1 }));
  const reset = () => { setQ(""); setRegion("all"); setTier("all"); };
  const filtered = q !== "" || region !== "all" || tier !== "all";
  const th = { sort, onSort: sortBy };

  return (
    <Reveal variant="media" className="fp-table-card">
      <div className="fp-controls">
        <label className="fp-search">
          <Icon d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search country or code…" aria-label="Search countries" />
        </label>
        <label className="fp-sel"><span>Region</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All regions</option>
            {regions.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label className="fp-sel"><span>Tier</span>
          <select value={tier} onChange={(e) => setTier(e.target.value as "all" | TierId)}>
            <option value="all">All tiers</option>
            {TIERS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </label>
      </div>
      <div className="fp-meta" aria-live="polite">
        <span><b>{rows.length}</b> of {COUNTRIES.length} countries</span>
        {filtered && <button type="button" onClick={reset}>Clear filters</button>}
      </div>
      <div className="fp-scroll">
        <table className="fp-table">
          <caption className="sr-only">Discount per country. Select a column header to sort.</caption>
          <thead><tr>
            <Th {...th} k="name">Primary Country</Th>
            <Th {...th} k="code">Country Code</Th>
            <Th {...th} k="gdp">GDP Per Capita</Th>
            <Th {...th} k="discount">% Discount</Th>
          </tr></thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.code3}>
                <th scope="row" data-label="Primary country">{c.name}</th>
                <td data-label="Country code">{c.code3}</td>
                <td data-label="GDP per capita">{c.gdpPerCapita != null ? `${usd.format(c.gdpPerCapita)}${c.year ? ` (${c.year})` : ""}` : "Not reported"}</td>
                <td data-label="% Discount" className={rowRate(c) === TBC ? "fp-tbc" : undefined}>{rowRate(c)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="fp-empty">No countries match your search. <button type="button" onClick={reset}>Clear filters</button></p>}
      </div>
      <p className="fp-source">
        Source: <a href={GDP_SOURCE.url} className="underline" rel="noopener noreferrer" target="_blank">World Bank Open Data</a>, GDP per capita (current US$, indicator NY.GDP.PCAP.CD), most recent value for each country, downloaded {GDP_SOURCE.fetchedAt}. Tier bands are a draft.
      </p>
    </Reveal>
  );
}

export function FairPrice() {
  const counts = TIERS.map((t) => ({ t, n: COUNTRIES.filter((c) => c.tier === t.id).length }));
  const band = (t: (typeof TIERS)[number]) =>
    t.minGdp == null && t.maxGdp == null ? "No current GDP per capita figure" : t.maxGdp == null ? `${usd.format(t.minGdp!)} and above` : t.minGdp == null ? `Below ${usd.format(t.maxGdp)}` : `${usd.format(t.minGdp)} to ${usd.format(t.maxGdp)}`;
  const toTable = () => document.getElementById("discounts")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });

  return (
    <div className="fp">
      <section className="fp-hero" aria-labelledby="fp-h1">
        <div className="fp-grid-bg" aria-hidden="true" />
        <Parallax depth={26}><span className="fp-orb fp-orb-a" /></Parallax>
        <Parallax depth={-18}><span className="fp-orb fp-orb-b" /></Parallax>
        <div className="fp-wrap fp-hero-grid">
          <div>
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Pricing", href: "/pricing" }, { label: "Fair Price Guarantee" }]} />
            <span className="eyebrow-pill"><span className="eyebrow-dot" />Pricing Policy</span>
            <h1 id="fp-h1" className="fp-h1"><TypedText text="Fair Price" accent="Guarantee." accentClass="fp-accent" /></h1>
            <p className="fp-lead">Asset tracking should not cost more because of where your organization is based. The Magic Tracker plans to adjust paid plan pricing by country, using GDP per capita, so organizations in every economy pay a fair price.</p>
            <p className="fp-notice"><b>Rates are being finalised.</b> The tiers below are set out; the percentage for each tier will be published here once confirmed.</p>
            <div className="fp-actions">
              <button type="button" className="btn-primary" onClick={toTable}>Find Your Country</button>
              <Link href="/pricing" className="btn-secondary">View Plans</Link>
            </div>
            <div className="fp-stats">
              <div><b>{COUNTRIES.length}</b><span>Countries Covered</span></div>
              <div><b>{TIERS.length - 1}</b><span>Pricing Tiers</span></div>
              <div><b>{COUNTRIES.filter((c) => c.tier === "review").length}</b><span>Reviewed Individually</span></div>
            </div>
          </div>
          <aside className="fp-snap" aria-label="Countries per pricing tier">
            <div className="fp-snap-head"><span className="fp-dot" aria-hidden="true" /><b>Pricing Tiers</b><small>by GDP per capita</small></div>
            <ul>
              {counts.map(({ t, n }, i) => (
                <li key={t.id} data-tier={t.id}>
                  <div className="fp-snap-row"><span className="fp-badge" data-tier={t.id}>{t.label}</span><span className="fp-snap-val">{tierRate(t.id)}</span></div>
                  <div className="fp-bar" aria-hidden="true"><i style={{ ["--w" as string]: `${Math.max(3, (n / COUNTRIES.length) * 100)}%`, ["--d" as string]: `${0.5 + i * 0.12}s` }} /></div>
                  <small>{n} countries</small>
                </li>
              ))}
            </ul>
            <p className="fp-snap-foot">Source: World Bank, downloaded {GDP_SOURCE.fetchedAt}</p>
          </aside>
        </div>
      </section>

      <section className="fp-sec" id="how">
        <div className="fp-wrap">
          <Heading eyebrow="How It Works" title="How Country-Based Pricing Works." lead="Your tier is set by the economy your organization operates in, and confirmed before it is applied." />
          <Reveal variant="stagger" className="fp-cols-3">
            {HOW.map((c) => (
              <Tilt key={c.title} className="fp-card"><span className="fp-ico"><Icon d={c.icon} /></span><h3>{c.title}</h3><p>{c.body}</p></Tilt>
            ))}
          </Reveal>
          <Reveal variant="stagger" className="fp-tiers">
            {counts.map(({ t, n }) => (
              <Tilt key={t.id} className="fp-tier" max={5} data-tier={t.id}>
                <span className="fp-badge" data-tier={t.id}>{t.label}</span>
                <b>{tierRate(t.id)}</b>
                <small>{band(t)}</small>
                <small>{n} countries</small>
              </Tilt>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="fp-sec fp-alt" id="eligibility">
        <div className="fp-wrap">
          <Heading eyebrow="Eligibility" title="Eligibility And Rules." lead="Simple rules that keep pricing fair for every customer." />
          <Reveal variant="stagger" className="fp-rules">
            {RULES.map((r) => (
              <Tilt key={r.title} className="fp-card fp-rule" max={4}><span className="fp-ico"><Icon d={r.icon} /></span><div><h3>{r.title}</h3><p>{r.body}</p></div></Tilt>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="fp-sec" id="apply">
        <div className="fp-wrap">
          <Heading eyebrow="How To Apply" title="Apply In Six Simple Steps." />
          <Reveal as="ol" variant="stagger" className="fp-steps">
            {STEPS.map((s, i) => (
              <li key={s.title}><Tilt className="fp-card fp-step" max={4}><span className="fp-num">{i + 1}</span><div><h3>{s.title}</h3><p>{s.body}</p></div></Tilt></li>
            ))}
          </Reveal>
          <div className="fp-apply"><Link href="/contact" className="btn-primary">Request Discount Verification</Link></div>
        </div>
      </section>

      <section className="fp-sec fp-alt" id="discounts">
        <div className="fp-wrap">
          <Heading eyebrow="Discount Per Country" title="Find Your Country's Price." lead={`Search, filter and sort all ${COUNTRIES.length} countries, listed from the lowest GDP per capita to the highest.`} />
          <DiscountTable />
        </div>
      </section>

      <section className="fp-sec">
        <div className="fp-wrap">
          <Reveal variant="media" className="fp-cta">
            <div><h2>Questions About Your Country&apos;s Price?</h2><p>Tell us where your organization is based and we will confirm your tier.</p></div>
            <div className="fp-actions" style={{ marginTop: 0 }}>
              <Link href="/signup" className="btn-primary">Get Started For Free</Link>
              <Link href="/contact" className="btn-secondary">Talk To Our Team</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
