"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity, ArrowRight, BookOpen, Code2, FileSpreadsheet, Globe, Grid2x2, Hand, Mail, ScanLine, Search, Shield, Sparkles, Users, X,
} from "lucide-react";
import {
  CATEGORIES, DIRECTORY, LETTERS, POPULAR, categoryCount, categoryName, hasLetter, letterOf,
  type DirectoryItem, type IntegrationKind,
} from "@/data/integrations-directory";

const ICONS = {
  scan: ScanLine, sheet: FileSpreadsheet, mail: Mail, code: Code2, users: Users,
  sparkles: Sparkles, shield: Shield, activity: Activity, globe: Globe,
} as const;

const PAGE = 12;
type Sort = "popular" | "az" | "category";
const SORTS: { id: Sort; label: string }[] = [
  { id: "popular", label: "Most Popular" },
  { id: "az", label: "A to Z" },
  { id: "category", label: "Category" },
];
const KINDS: ("All" | IntegrationKind)[] = ["All", "Built in", "Connection", "API", "Optional"];

const TOP_SEARCHES = ["Email", "Excel", "CSV", "API", "HR", "QR code", "Google", "Gmail", "SMTP", "OpenAI", "Android", "Backup", "Currency", "Reports", "Token", "Export"];

function Mark({ text, q }: { text: string; q: string }) {
  const terms = q.trim().split(/\s+/).filter(Boolean).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!terms.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${terms.join("|")})`, "gi"));
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? <mark key={i} className="rounded bg-[var(--accent-soft)] px-0.5 text-[var(--accent-deep)]">{p}</mark> : <React.Fragment key={i}>{p}</React.Fragment>,
      )}
    </>
  );
}

function score(d: DirectoryItem, terms: string[]) {
  const name = d.name.toLowerCase();
  const cat = categoryName(d.category).toLowerCase();
  const hay = `${name} ${d.summary.toLowerCase()} ${cat} ${d.keywords} ${d.audience.toLowerCase()} ${d.kind.toLowerCase()}`;
  let s = 0;
  for (const t of terms) {
    if (!hay.includes(t)) return 0; // every word must match
    s += name.includes(t) ? 5 : cat.includes(t) || d.keywords.includes(t) ? 3 : 1;
  }
  return s;
}

function Card({ d, q }: { d: DirectoryItem; q: string }) {
  const cat = CATEGORIES.find((c) => c.id === d.category)!;
  const Icon = ICONS[cat.icon];
  return (
    <Link href={d.href} className="card-enterprise group flex h-full gap-4 p-5">
      <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-deep)]">
        <Icon aria-hidden="true" className="size-7" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-display text-[16px] font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-deep)]"><Mark text={d.name} q={q} /></span>
          <span className="rounded-full border border-[var(--border-subtle)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">{d.kind}</span>
        </span>
        <span className="mt-1.5 block text-[14px] leading-relaxed text-[var(--text-secondary)]"><Mark text={d.summary} q={q} /></span>
        <span className="mt-2 block text-xs text-[var(--text-muted)]">{cat.name}</span>
      </span>
    </Link>
  );
}

/** A titled link list with a "Show more" toggle, like the lists under the Zapier grid. */
function LinkList({ title, items, initial = 5 }: { title: string; items: { label: string; href?: string; onPick?: () => void }[]; initial?: number }) {
  const [all, setAll] = useState(false);
  const rows = all ? items : items.slice(0, initial);
  return (
    <div>
      <h3 className="mb-3 text-sm font-bold text-[var(--text-primary)]">{title}</h3>
      <ul className="space-y-2.5">
        {rows.map((r) => (
          <li key={r.label}>{r.href ? <Link href={r.href} className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-deep)] hover:underline">{r.label}</Link> : <button type="button" onClick={r.onPick} className="text-left text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-deep)] hover:underline">{r.label}</button>}</li>
        ))}
      </ul>
      {items.length > initial && (
        <button type="button" onClick={() => setAll((v) => !v)} aria-expanded={all} className="mt-3 text-[14px] font-medium text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--accent-deep)]">
          {all ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}

const STRIP = [
  { icon: Hand, title: "Request an integration", text: "Tell us which system you would like connected.", cta: "Let us know", href: "/contact" },
  { icon: Code2, title: "Build on the API", text: "Connect your own tools and scripts over REST.", cta: "Read the API overview", href: "/integrations/rest-api-overview" },
  { icon: Grid2x2, title: "See what the product does", text: "Tracking, maintenance and reporting in one place.", cta: "Explore features", href: "/features" },
  { icon: BookOpen, title: "Learn more", text: "Guides for setting up and running The Magic Tracker.", cta: "Explore the guides", href: "/guides" },
];

export function IntegrationsDirectory() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const [letter, setLetter] = useState<string | null>(null);
  const [kind, setKind] = useState<"All" | IntegrationKind>("All");
  const [sort, setSort] = useState<Sort>("popular");
  const [shown, setShown] = useState(PAGE);
  const [focus, setFocus] = useState(false);
  const listId = useId();
  const results = useRef<HTMLElement>(null);

  // Read a shared link (?q=…&category=…&letter=…) once, after mount.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("category");
    /* eslint-disable react-hooks/set-state-in-effect */
    if (c && CATEGORIES.some((x) => x.id === c)) setCat(c);
    if (p.get("q")) setQ(p.get("q") ?? "");
    const l = (p.get("letter") ?? "").toUpperCase();
    if (/^([A-Z]|0-9)$/.test(l)) setLetter(l);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Keep the address in step so a filtered view can be shared.
  useEffect(() => {
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (cat) p.set("category", cat);
    if (letter) p.set("letter", letter);
    const s = p.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  }, [q, cat, letter]);

  const terms = useMemo(() => q.toLowerCase().split(/\s+/).filter(Boolean), [q]);

  const base = useMemo(
    () => DIRECTORY.filter((d) => (!cat || d.category === cat) && (!letter || letterOf(d.name) === letter))
      .map((d) => ({ d, s: terms.length ? score(d, terms) : 1 }))
      .filter((r) => r.s > 0),
    [terms, cat, letter],
  );

  const list = useMemo(() => {
    const rows = base.filter((r) => kind === "All" || r.d.kind === kind).sort((a, b) => {
      if (terms.length && b.s !== a.s) return b.s - a.s;
      if (sort === "az") return a.d.name.localeCompare(b.d.name);
      if (sort === "category") return categoryName(a.d.category).localeCompare(categoryName(b.d.category)) || a.d.name.localeCompare(b.d.name);
      return (a.d.popular ?? 99) - (b.d.popular ?? 99) || a.d.name.localeCompare(b.d.name);
    });
    return rows.map((r) => r.d);
  }, [base, kind, terms, sort]);

  const kindCount = (k: "All" | IntegrationKind) => (k === "All" ? base.length : base.filter((r) => r.d.kind === k).length);

  const suggestions = useMemo(
    () => (terms.length ? DIRECTORY.map((d) => ({ d, s: score(d, terms) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s).slice(0, 5).map((r) => r.d) : []),
    [terms],
  );

  // Only offer searches that actually return something.
  const searches = useMemo(
    () => TOP_SEARCHES.filter((t) => DIRECTORY.some((d) => score(d, [t.toLowerCase()]) > 0 || score(d, t.toLowerCase().split(" ")) > 0)),
    [],
  );

  const filtered = Boolean(q.trim() || cat || letter || kind !== "All");
  const clear = () => { setQ(""); setCat(null); setLetter(null); setKind("All"); setShown(PAGE); };
  const goTop = () => results.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const pickCat = (id: string | null) => { setCat(id); setLetter(null); setShown(PAGE); };
  const headline = cat ? categoryName(cat) : letter ? `Integrations starting with ${letter}` : "All integrations";
  const sortLabel = SORTS.find((s) => s.id === sort)!.label.toLowerCase();

  return (
    <div>
      {/* Search */}
      <div className="relative max-w-2xl">
        <form role="search" onSubmit={(e) => { e.preventDefault(); goTop(); }}>
          <label htmlFor="int-search" className="sr-only">Search integrations</label>
          <div className="flex items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 shadow-[var(--shadow-elevated)] focus-within:border-[var(--accent)]">
            <Search aria-hidden="true" className="size-5 shrink-0 text-[var(--text-muted)]" />
            <input
              id="int-search" type="search" value={q}
              onChange={(e) => { setQ(e.target.value); setShown(PAGE); }}
              onFocus={() => setFocus(true)}
              onBlur={() => setTimeout(() => setFocus(false), 120)}
              onKeyDown={(e) => { if (e.key === "Escape") setQ(""); }}
              placeholder="Search integrations: Gmail, API, Excel, HR…"
              autoComplete="off" aria-controls={listId}
              className="min-h-14 w-full bg-transparent text-base text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="grid size-9 shrink-0 place-items-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                <X aria-hidden="true" className="size-4" />
              </button>
            )}
          </div>
        </form>
        {focus && suggestions.length > 0 && (
          <ul id={listId} aria-label="Suggestions" className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--shadow-elevated)]">
            {suggestions.map((d) => (
              <li key={d.slug}>
                <Link href={d.href} className="flex min-h-12 items-center justify-between gap-3 px-4 py-2.5 text-sm hover:bg-[var(--accent-soft)]">
                  <span className="font-semibold text-[var(--text-primary)]"><Mark text={d.name} q={q} /></span>
                  <span className="shrink-0 text-xs text-[var(--text-muted)]">{categoryName(d.category)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Type tabs with counts */}
      <div role="tablist" aria-label="Integration type" className="mt-8 flex gap-2 overflow-x-auto pb-1">
        {KINDS.map((k) => (
          <button
            key={k} type="button" role="tab" aria-selected={kind === k}
            onClick={() => { setKind(k); setShown(PAGE); }}
            className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold ${kind === k ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-deep)]" : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}
          >
            {k}
            <span className="rounded-full bg-[var(--bg-card)] px-2 py-0.5 text-xs text-[var(--text-muted)]">{kindCount(k)}</span>
          </button>
        ))}
      </div>

      {/* Sidebar + results */}
      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        <aside aria-label="Filters" className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="mb-2 text-sm font-bold text-[var(--text-primary)]">Sort Integrations By</h2>
          <ul role="radiogroup" aria-label="Sort by" className="mb-6 flex flex-wrap gap-x-5 gap-y-1 lg:block lg:space-y-1">
            {SORTS.map((s) => (
              <li key={s.id}>
                <label className="flex min-h-9 cursor-pointer items-center gap-2 text-[14px] text-[var(--text-secondary)]">
                  <input type="radio" name="int-sort" checked={sort === s.id} onChange={() => setSort(s.id)} className="accent-[var(--accent)]" />
                  {s.label}
                </label>
              </li>
            ))}
          </ul>
          <h2 id="int-cats" className="mb-2 text-sm font-bold text-[var(--text-primary)]">Categories</h2>
          <ul className="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-0.5 lg:overflow-visible" aria-labelledby="int-cats">
            <li className="shrink-0">
              <button type="button" onClick={() => pickCat(null)} aria-current={!cat || undefined} className={`flex min-h-9 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-[14px] ${!cat ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent-deep)]" : "text-[var(--text-secondary)] hover:bg-[var(--accent-soft)]"}`}>
                <span>All Integrations</span><span className="text-xs text-[var(--text-muted)]">{DIRECTORY.length}</span>
              </button>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.id} className="shrink-0">
                <button type="button" onClick={() => pickCat(cat === c.id ? null : c.id)} aria-current={cat === c.id || undefined} className={`flex min-h-9 w-full items-center justify-between gap-3 whitespace-nowrap rounded-lg px-3 text-left text-[14px] lg:whitespace-normal ${cat === c.id ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent-deep)]" : "text-[var(--text-secondary)] hover:bg-[var(--accent-soft)]"}`}>
                  <span>{c.name}</span><span className="text-xs text-[var(--text-muted)]">{categoryCount(c.id)}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section ref={results} aria-labelledby="int-all" className="min-w-0 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="int-all" className="font-display text-2xl font-bold text-[var(--text-primary)]">{headline}</h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]" role="status" aria-live="polite">
                {list.length === 0 ? "0" : `1 - ${Math.min(shown, list.length)}`} of {list.length} integrations by {sortLabel}
              </p>
            </div>
            {filtered && (
              <button type="button" onClick={clear} className="min-h-10 rounded-full border border-[var(--border-subtle)] px-4 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Clear filters</button>
            )}
          </div>

          {list.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-subtle)] p-10 text-center">
              <p className="font-display text-lg font-bold text-[var(--text-primary)]">No integrations match these filters</p>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">Try a shorter word, such as “email”, “api” or “excel”, or clear the filters.</p>
              <button type="button" onClick={clear} className="mt-5 min-h-11 rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-[var(--accent-contrast,#fff)]">Clear filters</button>
            </div>
          ) : (
            <>
              <ul className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
                {list.slice(0, shown).map((d) => <li key={d.slug}><Card d={d} q={q} /></li>)}
              </ul>
              {shown < list.length && (
                <div className="mt-8 text-center">
                  <button type="button" onClick={() => setShown((n) => n + PAGE)} className="min-h-11 rounded-full border border-[var(--accent)] px-7 text-sm font-bold text-[var(--accent-deep)] hover:bg-[var(--accent-soft)]">
                    Load more ({list.length - shown} left)
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {/* Looking for something else? */}
      <section aria-labelledby="int-else" className="mt-20">
        <h2 id="int-else" className="font-display text-2xl font-bold text-[var(--text-primary)]">Looking for something else?</h2>
        <ul className="mt-6 grid overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] sm:grid-cols-2 lg:grid-cols-4">
          {STRIP.map(({ icon: Icon, title, text, cta, href }) => (
            <li key={title} className="border-b border-[var(--border-subtle)] last:border-b-0 sm:[&:nth-child(2n)]:border-l lg:border-b-0 lg:[&:not(:first-child)]:border-l">
              <Link href={href} className="flex h-full flex-col gap-2 p-6 hover:bg-[var(--accent-soft)]">
                <Icon aria-hidden="true" className="size-6 text-[var(--accent-deep)]" />
                <h3 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">{title}</h3>
                <p className="flex-1 text-[14px] leading-relaxed text-[var(--text-secondary)]">{text}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[var(--text-primary)]">{cta} <ArrowRight aria-hidden="true" className="size-3.5" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Apps by title */}
      <nav aria-label="Integrations by title" className="mt-16 text-center">
        <p className="mb-3 text-sm text-[var(--text-secondary)]">Integrations by title</p>
        <ul className="flex flex-wrap justify-center gap-x-1 gap-y-1">
          {LETTERS.map((l) => (
            <li key={l}>
              {hasLetter(l) ? (
                <button type="button" onClick={() => { setLetter(letter === l ? null : l); setCat(null); setShown(PAGE); goTop(); }} aria-pressed={letter === l} className={`grid min-h-9 min-w-9 place-items-center rounded-md px-1.5 text-sm ${letter === l ? "bg-[var(--accent)] font-bold text-[var(--accent-contrast,#fff)]" : "text-[var(--text-primary)] hover:bg-[var(--accent-soft)]"}`}>{l}</button>
              ) : (
                <span aria-disabled="true" className="grid min-h-9 min-w-9 place-items-center text-sm text-[var(--text-muted)]/60">{l}</span>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Link lists */}
      <div className="mt-14 grid gap-10 border-t border-[var(--border-subtle)] pt-10 sm:grid-cols-2 lg:grid-cols-3">
        <LinkList title="Top searches" items={searches.map((t) => ({ label: `${t} integrations`, onPick: () => { setCat(null); setLetter(null); setKind("All"); setQ(t); setShown(PAGE); goTop(); } }))} />
        <LinkList title="Popular integrations" items={POPULAR.map((d) => ({ label: d.name, href: d.href }))} />
        <LinkList title="Top integrations by category" items={CATEGORIES.map((c) => ({ label: c.name, onPick: () => { setQ(""); setKind("All"); pickCat(c.id); goTop(); } }))} />
      </div>
    </div>
  );
}
