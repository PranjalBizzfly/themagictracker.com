"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { AlertCircle, ChevronDown, Search } from "lucide-react";
import { getCountry, searchCountries } from "@/lib/countries";
import { phoneMaxLength, sanitizePhoneInput } from "@/lib/phone";

export interface PhoneFieldProps {
  /** Base id; the number input uses it, the error uses `${id}-error`. */
  id: string;
  /** Visible label text (Title Case). */
  label?: string;
  /** Marks the label as optional instead of required. */
  optional?: boolean;
  /** ISO country code, e.g. "IN". */
  country: string;
  value: string;
  onCountryChange: (code: string) => void;
  /** Called with digits only; `rejected` is true when letters or symbols were dropped. */
  onValueChange: (value: string, rejected: boolean) => void;
  onBlur?: () => void;
  /** Error message to show. Leave empty for none. */
  error?: string;
  inputRef?: (el: HTMLInputElement | null) => void;
  placeholder?: string;
  autoComplete?: string;
  className?: string;
}

/**
 * Country code picker + digits-only number input.
 * The picker is a searchable combobox (name, ISO code or dial code).
 */
export function PhoneField({
  id,
  label = "Phone Number",
  optional,
  country,
  value,
  onCountryChange,
  onValueChange,
  onBlur,
  error,
  inputRef,
  placeholder = "Phone number",
  autoComplete = "tel-national",
  className = "",
}: PhoneFieldProps) {
  const uid = useId();
  const listId = `${uid}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const current = getCountry(country);
  const results = useMemo(() => searchCountries(query), [query]);
  const errorId = `${id}-error`;

  const close = (refocus = false) => {
    setOpen(false);
    setQuery("");
    if (refocus) rootRef.current?.querySelector<HTMLButtonElement>("button[data-trigger]")?.focus();
  };

  const openList = () => {
    const idx = searchCountries("").findIndex((c) => c.code === country);
    setActive(Math.max(0, idx));
    setOpen(true);
  };

  // Focus the search box when opened; close on outside click.
  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the active option in view.
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, results]);

  const choose = (code: string) => {
    onCountryChange(code);
    close(true);
  };

  const onSearchKey = (e: React.KeyboardEvent) => {
    const last = results.length - 1;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(last, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(Math.max(0, last));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const c = results[active];
      if (c) choose(c.code);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close(true);
    } else if (e.key === "Tab") {
      close();
    }
  };

  const invalid = Boolean(error);
  const border = invalid
    ? "border-[#dc2626] focus-within:border-[#dc2626] focus-within:ring-[#dc2626]/15"
    : "border-[var(--border-subtle)] hover:border-[var(--border-strong)] focus-within:border-[var(--accent)] focus-within:ring-[var(--accent)]/15";

  return (
    <div className={`min-w-0 ${className}`} ref={rootRef}>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-[var(--text-primary)]">
        {label}
        {optional ? <span className="font-normal text-[var(--text-muted)]"> (Optional)</span> : " *"}
      </label>
      <div className="relative">
        <div
          className={`flex min-h-[49px] w-full min-w-0 items-stretch rounded-xl border bg-[var(--bg-input)] transition-[border-color,box-shadow] duration-200 focus-within:ring-4 motion-reduce:transition-none ${border}`}
        >
          <button
            type="button"
            data-trigger
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listId}
            aria-label={`Country code: ${current.name} ${current.dial}. Change`}
            onClick={() => (open ? close() : openList())}
            onKeyDown={(e) => {
              if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
                e.preventDefault();
                openList();
              }
            }}
            className="flex shrink-0 items-center gap-1.5 rounded-l-xl border-r border-[var(--border-subtle)] bg-[var(--bg-section)] px-3 text-[15px] font-medium text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
          >
            <span aria-hidden="true" className="text-lg leading-none">
              {current.flag}
            </span>
            <span className="tabular-nums">{current.dial}</span>
            <ChevronDown className={`size-3.5 text-[var(--text-muted)] transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          <input
            id={id}
            ref={inputRef}
            type="tel"
            inputMode="tel"
            autoComplete={autoComplete}
            maxLength={phoneMaxLength(country) + 4}
            value={value}
            placeholder={placeholder}
            onChange={(e) => {
              const clean = sanitizePhoneInput(e.target.value, country);
              onValueChange(clean.value, clean.rejected);
            }}
            onBlur={onBlur}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? errorId : undefined}
            className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3.5 py-3 text-[15px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />
        </div>

        {open && (
          <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--shadow-elevated)] sm:right-auto sm:w-[22rem] sm:max-w-[calc(100vw-2rem)]">
            <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] px-3">
              <Search className="size-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              <input
                ref={searchRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={results[active] ? `${uid}-opt-${results[active].code}` : undefined}
                aria-autocomplete="list"
                aria-label="Search countries or dial codes"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onSearchKey}
                placeholder="Search country or code"
                className="min-w-0 flex-1 bg-transparent py-2.5 text-[14px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
              />
            </div>
            <ul ref={listRef} id={listId} role="listbox" aria-label="Countries" className="max-h-60 overflow-y-auto overscroll-contain py-1">
              {results.length === 0 && <li className="px-3 py-3 text-sm text-[var(--text-muted)]">No countries found.</li>}
              {results.map((c, i) => (
                <li
                  key={c.code}
                  id={`${uid}-opt-${c.code}`}
                  data-index={i}
                  role="option"
                  aria-selected={c.code === country}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => choose(c.code)}
                  onMouseMove={() => setActive(i)}
                  className={`flex cursor-pointer items-center gap-2.5 px-3 py-2 text-[14px] text-[var(--text-primary)] ${
                    i === active ? "bg-[var(--accent-soft)]" : ""
                  } ${c.code === country ? "font-semibold" : ""}`}
                >
                  <span aria-hidden="true" className="text-lg leading-none">
                    {c.flag}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{c.name}</span>
                  <span className="shrink-0 tabular-nums text-[var(--text-secondary)]">{c.dial}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {error && (
        <p id={errorId} className="animate-swap mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#dc2626] dark:text-[#f87171]">
          <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
