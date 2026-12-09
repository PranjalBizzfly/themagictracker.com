"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Globe2, Search } from "lucide-react";
import { BILLING_CURRENCY, COUNTRIES, getCountry, getCurrency } from "@/lib/currency";
import { useCurrency } from "./CurrencyProvider";

interface CurrencySelectorProps {
  /** Which edge the popover lines up with. */
  align?: "left" | "right";
  /** "compact" shows flag + code only (header); "full" adds a label. */
  size?: "compact" | "full";
  className?: string;
}

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]";

export function CurrencySelector({ align = "right", size = "compact", className = "" }: CurrencySelectorProps) {
  const { country, currency, setCountry } = useCurrency();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const popoverId = useId();

  const current = getCountry(country);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter((c) => {
      const cur = getCurrency(c.currency);
      return (
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase() === q ||
        c.currency.toLowerCase().includes(q) ||
        cur.name.toLowerCase().includes(q)
      );
    });
  }, [query]);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.removeEventListener("mousedown", onDown);
      cancelAnimationFrame(raf);
    };
  }, [open]);

  const close = (returnFocus = true) => {
    setOpen(false);
    setQuery("");
    if (returnFocus) buttonRef.current?.focus();
  };

  const focusOption = (index: number) => {
    const options = listRef.current?.querySelectorAll<HTMLButtonElement>("button");
    if (!options || options.length === 0) return;
    const i = (index + options.length) % options.length;
    options[i].focus();
  };

  const onPopoverKeyDown = (e: React.KeyboardEvent) => {
    const options = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    const index = options.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      focusOption(index + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (index <= 0) inputRef.current?.focus();
      else focusOption(index - 1);
    } else if (e.key === "Home" && index >= 0) {
      e.preventDefault();
      focusOption(0);
    } else if (e.key === "End" && index >= 0) {
      e.preventDefault();
      focusOption(options.length - 1);
    }
  };

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? close(false) : setOpen(true))}
        aria-expanded={open}
        aria-controls={open ? popoverId : undefined}
        aria-haspopup="dialog"
        aria-label={`Country and currency: ${current?.name ?? country}, ${currency}. Change`}
        className={`inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-[0.9rem] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-muted)] motion-reduce:transition-none ${focusRing}`}
      >
        {current ? (
          <span aria-hidden="true" className="text-base leading-none">
            {current.flag}
          </span>
        ) : (
          <Globe2 className="size-4 text-[var(--accent-deep)]" aria-hidden="true" />
        )}
        {size === "full" && <span className="text-[var(--text-secondary)]">Prices In</span>}
        <span className="font-semibold tabular-nums">{currency}</span>
        <ChevronDown
          aria-hidden="true"
          className={`size-3.5 text-[var(--text-muted)] transition-transform duration-150 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          id={popoverId}
          role="dialog"
          aria-label="Choose country and display currency"
          onKeyDown={onPopoverKeyDown}
          className={`animate-pop absolute top-full z-50 mt-2 w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] shadow-[var(--shadow-elevated)] max-sm:fixed max-sm:inset-x-3 max-sm:bottom-3 max-sm:top-auto max-sm:w-auto ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          <div className="border-b border-[var(--border-subtle)] p-2.5">
            <label className="relative block">
              <span className="sr-only">Search Countries Or Currencies</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    focusOption(0);
                  } else if (e.key === "Enter" && results.length > 0) {
                    e.preventDefault();
                    setCountry(results[0].code);
                    close();
                  }
                }}
                placeholder="Country or currency"
                className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)]"
              />
            </label>
          </div>

          <ul ref={listRef} className="max-h-[min(18rem,45dvh)] overflow-y-auto overscroll-contain p-1.5" aria-label="Countries">
            {results.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-[var(--text-muted)]">No matches</li>
            )}
            {results.map((c) => {
              const selected = c.code === country;
              return (
                <li key={c.code}>
                  <button
                    type="button"
                    aria-current={selected ? "true" : undefined}
                    onClick={() => {
                      setCountry(c.code);
                      close();
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors motion-reduce:transition-none outline-none focus-visible:bg-[var(--bg-muted)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      selected
                        ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span aria-hidden="true" className="text-lg leading-none">
                      {c.flag}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-medium">{c.name}</span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">{c.currency}</span>
                    {selected && <Check aria-hidden="true" className="size-4 text-[var(--accent-deep)]" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="border-t border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3.5 py-2.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
            Other currencies are estimates for reference. Plans are billed in {BILLING_CURRENCY}.
          </p>
        </div>
      )}
    </div>
  );
}
