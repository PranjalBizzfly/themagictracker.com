"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ChevronUp } from "lucide-react";

export interface DirectoryEntry {
  slug: string;
  title: string;
  section: string;
}

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]";

export function PageDirectory({ entries, sections }: { entries: DirectoryEntry[]; sections: string[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("All");
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  const q = query.trim().toLowerCase();
  const matches = useMemo(
    () =>
      entries.filter(
        (e) => (filter === "All" || e.section === filter) && (!q || `${e.title} ${e.slug}`.toLowerCase().includes(q)),
      ),
    [entries, filter, q],
  );

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of entries) map.set(e.section, (map.get(e.section) ?? 0) + 1);
    return map;
  }, [entries]);

  const visibleSections = sections.filter((s) => matches.some((m) => m.section === s));
  const allCollapsed = visibleSections.length > 0 && visibleSections.every((s) => collapsed.has(s));

  const toggle = (section: string) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(section)) next.delete(section);
      else next.add(section);
      return next;
    });

  return (
    <>
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <label className="flex h-14 flex-1 items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-input)] px-5 focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--accent)]/30">
            <Search aria-hidden="true" className="size-5 shrink-0 text-[var(--text-secondary)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pages..."
              aria-label="Search pages"
              className="w-full bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
          </label>
          <div className="flex shrink-0 items-center justify-between gap-5 sm:justify-end">
            <span className="text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)]" aria-live="polite">
              {matches.length} Pages
            </span>
            <button
              type="button"
              onClick={() => setCollapsed(allCollapsed ? new Set() : new Set(visibleSections))}
              className={`rounded border-b-2 border-[var(--accent)] pb-0.5 text-sm font-bold text-[var(--text-primary)] ${focusRing}`}
            >
              {allCollapsed ? "Expand All" : "Collapse All"}
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5" role="group" aria-label="Filter by section">
          {["All", ...sections].map((s) => {
            const on = filter === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setFilter(s)}
                aria-pressed={on}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors motion-reduce:transition-none ${focusRing} ${
                  on
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)] ring-1 ring-[var(--accent)]"
                    : "border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                }`}
              >
                {s}
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  {s === "All" ? entries.length : counts.get(s)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {visibleSections.length === 0 ? (
        <p className="py-16 text-center text-[var(--text-muted)]">No pages match &ldquo;{query}&rdquo;.</p>
      ) : (
        visibleSections.map((section) => {
          const items = matches.filter((m) => m.section === section);
          const isCollapsed = collapsed.has(section);
          return (
            <section key={section} className="mt-14" aria-labelledby={`dir-${section.replace(/\W+/g, "-")}`}>
              <div className="flex items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                <h2
                  id={`dir-${section.replace(/\W+/g, "-")}`}
                  className="relative font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] after:absolute after:-bottom-[1.1rem] after:left-0 after:h-0.5 after:w-12 after:bg-[var(--accent)]"
                >
                  {section}
                </h2>
                <button
                  type="button"
                  onClick={() => toggle(section)}
                  aria-expanded={!isCollapsed}
                  className={`inline-flex items-center gap-1.5 rounded text-sm font-bold text-[var(--text-primary)] ${focusRing}`}
                >
                  {items.length} {items.length === 1 ? "Page" : "Pages"}
                  <ChevronUp
                    aria-hidden="true"
                    className={`size-4 transition-transform motion-reduce:transition-none ${isCollapsed ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
              {!isCollapsed && (
                <ul className="grid grid-cols-1 gap-x-8 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={item.slug}
                        className={`block rounded py-3.5 text-base font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-deep)] motion-reduce:transition-none ${focusRing}`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })
      )}
    </>
  );
}
