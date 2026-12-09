"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
  /** Optional follow-up link shown under the answer. */
  link?: { href: string; label: string };
}

/**
 * One question open at a time: opening another closes the one that was open.
 * Centred with a readable maximum width. Arrow keys, Home and End move between questions.
 */
export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const last = items.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowDown") next = idx === last ? 0 : idx + 1;
    else if (e.key === "ArrowUp") next = idx === 0 ? last : idx - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next !== null) {
      e.preventDefault();
      buttons.current[next]?.focus();
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-2xl bg-white overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={`transition-colors duration-300 motion-reduce:transition-none ${
              isOpen ? "bg-[var(--bg-muted)]/40" : ""
            }`}
          >
            <h3>
              <button
                type="button"
                id={`faq-q-${idx}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${idx}`}
                ref={(el) => {
                  buttons.current[idx] = el;
                }}
                onKeyDown={(e) => onKeyDown(e, idx)}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group w-full px-4 py-4 sm:px-6 sm:py-4.5 text-left flex items-center justify-between gap-4 hover:bg-[var(--bg-muted)] transition-colors motion-reduce:transition-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
              >
                <span
                  className={`font-display font-bold text-[17px] transition-colors duration-200 motion-reduce:transition-none ${
                    isOpen
                      ? "text-[var(--accent-deep)]"
                      : "text-[var(--text-primary)] group-hover:text-[var(--accent-deep)]"
                  }`}
                >
                  {item.q}
                </span>
                <span
                  className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-[background-color,color,rotate] duration-300 motion-reduce:transition-none ${
                    isOpen
                      ? "rotate-45 bg-[var(--acc-fill)] text-[var(--acc-fill-fg)]"
                      : "bg-[var(--bg-muted)] text-[var(--text-primary)]"
                  }`}
                  aria-hidden="true"
                >
                  <Plus className="w-4 h-4" />
                </span>
              </button>
            </h3>
            {/* grid-rows 0fr→1fr animates height without measuring the DOM. */}
            <div
              id={`faq-a-${idx}`}
              role="region"
              aria-labelledby={`faq-q-${idx}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-5 text-[15px] text-[var(--text-secondary)] leading-relaxed sm:px-6">
                  <p>{item.a}</p>
                  {item.link && (
                    <Link
                      href={item.link.href}
                      className="mt-1 inline-flex items-center gap-1 rounded py-1 font-semibold text-[var(--accent-deep)] link-underline outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      {item.link.label}
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
