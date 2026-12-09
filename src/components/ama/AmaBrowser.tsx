"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Loader2, MessageCircleQuestion, Search, UserRound } from "lucide-react";
import type { PublicAmaPage } from "@/lib/ama/types";

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export function AmaBrowser({ initial }: { initial: PublicAmaPage }) {
  const [data, setData] = useState(initial);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const first = useRef(true);
  const seq = useRef(0);

  async function fetchPage(page: number, append: boolean, term = q, cat = category) {
    const id = ++seq.current;
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page: String(page), pageSize: String(initial.pageSize) });
      if (term.trim()) params.set("q", term.trim());
      if (cat) params.set("category", cat);
      const res = await fetch(`/api/ama/public?${params}`);
      if (!res.ok) throw new Error();
      const next = (await res.json()) as PublicAmaPage;
      if (id !== seq.current) return; // a newer request superseded this one
      setData((prev) => ({ ...next, items: append ? [...prev.items, ...next.items] : next.items, categories: next.categories.length ? next.categories : prev.categories }));
    } catch {
      if (id === seq.current) setError("Couldn't load questions. Please try again.");
    } finally {
      if (id === seq.current) setLoading(false);
    }
  }

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = setTimeout(() => void fetchPage(1, false), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, category]);

  const toggle = (id: string) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const filtering = q.trim() || category;
  const hasMore = data.items.length < data.total;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            maxLength={100}
            aria-label="Search answered questions"
            placeholder="Search questions and answers"
            className="min-h-[49px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] py-3 pl-10 pr-4 text-[15px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/15"
          />
        </div>
      </div>

      {data.categories.length > 0 && (
        <div role="group" aria-label="Filter by category" className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-2 sm:flex-wrap sm:overflow-visible">
          {[{ category: "", count: -1 }, ...data.categories].map((c) => {
            const active = category === c.category;
            return (
              <button
                key={c.category || "all"}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c.category)}
                className={`min-h-10 shrink-0 whitespace-nowrap rounded-full border px-3.5 text-sm font-semibold transition-colors motion-reduce:transition-none ${
                  active
                    ? "border-transparent bg-[var(--acc-fill)] text-[var(--acc-fill-fg)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                }`}
              >
                {c.category || "All"}
              </button>
            );
          })}
        </div>
      )}

      <p className="mt-3 text-sm text-[var(--text-muted)]" aria-live="polite">
        {data.total} {data.total === 1 ? "question" : "questions"}
        {filtering ? " match your filters" : " answered"}
      </p>

      <ul className={`mt-4 space-y-3 transition-opacity motion-reduce:transition-none ${loading && !data.items.length ? "opacity-60" : ""}`}>
        {data.items.map((item) => {
          const isOpen = open.has(item.id);
          return (
            <li key={item.id} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)] motion-reduce:transition-none">
              <h3 className="m-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`ama-a-${item.id}`}
                  onClick={() => toggle(item.id)}
                  className="flex min-h-14 w-full items-start gap-3 rounded-2xl p-4 text-left sm:p-5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[var(--accent-deep)]">
                      <span className="rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5">{item.category}</span>
                    </span>
                    <span className="font-display block break-words text-[1.05rem] font-semibold leading-snug text-[var(--text-primary)] [overflow-wrap:anywhere]">{item.question}</span>
                  </span>
                  <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              </h3>
              <div id={`ama-a-${item.id}`} role="region" aria-label="Answer" hidden={!isOpen} className="animate-swap border-t border-[var(--border-subtle)] px-4 pb-5 pt-4 sm:px-5">
                <p className="whitespace-pre-line break-words text-[15px] leading-relaxed text-[var(--text-secondary)] [overflow-wrap:anywhere]">{item.answer}</p>
                <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <UserRound className="h-3.5 w-3.5" aria-hidden="true" /> Asked by {item.author}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={item.publishedAt}>Published {fmt(item.publishedAt)}</time>
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {!data.items.length && !loading && (
        <div className="mt-4 rounded-2xl border border-dashed border-[var(--border-strong)] p-8 text-center">
          <MessageCircleQuestion className="mx-auto h-8 w-8 text-[var(--text-muted)]" aria-hidden="true" />
          <p className="mt-3 font-semibold text-[var(--text-primary)]">{filtering ? "No questions match your search." : "No answers published yet."}</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{filtering ? "Try a different word or category." : "Be the first to ask: submit a question above."}</p>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-4 text-center text-sm font-medium text-[#dc2626] dark:text-[#f87171]">
          {error}
        </p>
      )}

      {hasMore && (
        <div className="mt-6 text-center">
          <button type="button" className="btn-secondary min-h-11" disabled={loading} onClick={() => void fetchPage(Math.floor(data.items.length / data.pageSize) + 1, true)}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Loading…
              </>
            ) : (
              `Load more (${data.total - data.items.length} left)`
            )}
          </button>
        </div>
      )}
    </div>
  );
}
