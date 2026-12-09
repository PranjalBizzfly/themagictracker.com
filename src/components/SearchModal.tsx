"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, LayoutGrid } from "lucide-react";
import { categoryLabel } from "@/data/navigation";
import { ALL_PAGES, PAGE_BY_SLUG, type PageEntry } from "@/data/pages";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const START_HERE = [
  "/platform/asset-register",
  "/platform/preventive-maintenance",
  "/features/qr-label-generation",
  "/guides/quickstart-set-up-in-an-afternoon",
  "/pricing",
  "/contact/contact-sales",
];

const MAX_RESULTS = 8;

export function SearchModal({ open, onClose }: SearchModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setQuery("");
    setActive(0);
    onClose();
  };

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        setActive(0);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const searching = query.trim().length > 0;

  const results = useMemo<PageEntry[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return START_HERE.map((slug) => PAGE_BY_SLUG[slug]).filter(Boolean);
    const words = q.split(/\s+/);
    const scored: [number, PageEntry][] = [];
    for (const p of ALL_PAGES) {
      const title = p.title.toLowerCase();
      const rest = `${categoryLabel(p.category)} ${p.purpose} ${p.slug}`.toLowerCase();
      if (!words.every((w) => title.includes(w) || rest.includes(w))) continue;
      scored.push([title.startsWith(q) ? 0 : title.includes(q) ? 1 : words.every((w) => title.includes(w)) ? 2 : 3, p]);
    }
    return scored.sort((a, b) => a[0] - b[0]).slice(0, MAX_RESULTS).map(([, p]) => p);
  }, [query]);

  if (!open) return null;

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      router.push(results[active].slug);
      handleClose();
    }
  };

  return (
    <div
      className="animate-fade fixed inset-0 z-50 flex items-start justify-center bg-[#0a1d3c]/40 px-4 pt-16 backdrop-blur-xs dark:bg-black/65 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search The Magic Tracker"
      onClick={handleClose}
    >
      <div
        className="animate-pop w-full max-w-[44rem] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--accent)] px-4 py-3.5 ring-1 ring-inset ring-[var(--accent)]">
          <Search aria-hidden="true" className="size-5 shrink-0 text-[var(--text-secondary)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Search features, solutions, guides..."
            aria-label="Search pages"
            className="w-full bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close search"
            className="shrink-0 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-muted)] px-2.5 py-1.5 text-xs font-bold text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-2 pb-3 pt-4">
          <p className="px-4 pb-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--accent-deep)]">
            {searching ? "Results" : "Start here"}
          </p>
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              No pages match &ldquo;{query}&rdquo;. Try{" "}
              <span className="font-semibold text-[var(--text-primary)]">maintenance</span>,{" "}
              <span className="font-semibold text-[var(--text-primary)]">QR</span> or{" "}
              <span className="font-semibold text-[var(--text-primary)]">audits</span>.
            </div>
          ) : (
            <ul>
              {results.map((page, idx) => {
                const on = idx === active;
                return (
                  <li key={page.slug}>
                    <Link
                      href={page.slug}
                      onClick={handleClose}
                      onMouseEnter={() => setActive(idx)}
                      className={`flex items-center justify-between gap-4 rounded-xl px-4 py-3 outline-none transition-colors motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                        on ? "bg-[var(--accent-soft)] text-[var(--accent-deep)]" : "text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="min-w-0 truncate text-base font-bold">{page.title}</span>
                      {searching && (
                        <span className="ml-auto hidden shrink-0 rounded-full bg-[var(--bg-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] sm:inline">
                          {categoryLabel(page.category)}
                        </span>
                      )}
                      <ArrowRight
                        aria-hidden="true"
                        className={`size-4 shrink-0 ${on ? "text-[var(--accent-deep)]" : "text-[var(--text-secondary)]"}`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="px-4 pb-1 pt-4 text-sm text-[var(--text-muted)]">
            Type to search every page on the site. Use ↑ ↓ to move, Enter to open.
          </p>
        </div>

        <Link
          href="/sitemap-directory"
          onClick={handleClose}
          className="group flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-5 py-4 outline-none transition-colors hover:bg-[var(--bg-muted)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] motion-reduce:transition-none"
        >
          <span className="flex items-center gap-3 font-bold text-[var(--text-primary)]">
            <LayoutGrid aria-hidden="true" className="size-4 text-[var(--accent-deep)]" />
            Explore All Pages
          </span>
          <span className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
            {ALL_PAGES.length} Pages
            <ArrowRight aria-hidden="true" className="size-4 text-[var(--accent-deep)] transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </span>
        </Link>
      </div>
    </div>
  );
}
