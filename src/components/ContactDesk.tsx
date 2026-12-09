"use client";

import React, { useState } from "react";
import { ArrowRight, Bug, Check, CreditCard, Lightbulb, MessageSquare, UserRound } from "lucide-react";
import { CATEGORIES, ContactForm, type Category } from "./ContactForm";
import { Reveal, usePrefersReducedMotion } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

const TOPICS: Record<Category, { Icon: typeof Bug; text: string; include: string[] }> = {
  General: {
    Icon: MessageSquare,
    text: "Questions about the product, or whether it fits your organization.",
    include: ["What kind of assets you look after", "Roughly how many people would use it", "What you use to track them today"],
  },
  "Technical Issue": {
    Icon: Bug,
    text: "Something isn't working: scanning, imports, sign-in or reports.",
    include: ["What you were doing and what happened", "The browser or Android device you used", "The exact wording of any error message"],
  },
  Billing: {
    Icon: CreditCard,
    text: "Plans, limits, upgrades and invoices.",
    include: ["Your organization name", "The plan you're on or considering", "The limit or charge you're asking about"],
  },
  "Feature Request": {
    Icon: Lightbulb,
    text: "Tell us what would make your team's work easier.",
    include: ["The task you're trying to get done", "How you handle it today", "What a good result would look like"],
  },
  Account: {
    Icon: UserRound,
    text: "Access, roles and your organization's workspace.",
    include: ["Your organization name", "The role or person affected", "What you expected to be able to do"],
  },
};

/** Category cards and the form, sharing one selected category. */
export function ContactDesk() {
  const [category, setCategory] = useState<Category>("General");
  const reduced = usePrefersReducedMotion();

  const choose = (c: Category) => {
    setCategory(c);
    document.getElementById("contact-form")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    document.getElementById("contact-name")?.focus({ preventScroll: true });
  };

  return (
    <>
      <section id="topics" className="scroll-mt-24 section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Choose A Topic" title="How Can We Help?">
            Pick the closest match and we&apos;ll set it on the form for you.
          </SectionHeading>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 sm:max-lg:[&>li:last-child]:col-span-2">
            {CATEGORIES.map((c, i) => {
              const { Icon, text } = TOPICS[c];
              const selected = c === category;
              return (
                <li key={c} className="sm:last:col-span-2 lg:last:col-span-1">
                  <Reveal delayMs={i * 70} className="h-full">
                    <button
                      type="button"
                      onClick={() => choose(c)}
                      aria-pressed={selected}
                      className={`tile-hover group flex h-full w-full flex-col rounded-2xl border p-5 text-left shadow-[var(--shadow-card)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                        selected
                          ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
                      }`}
                    >
                      <span className="grid size-11 place-items-center rounded-xl bg-[image:var(--grad-brand)] text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="mt-4 text-base font-bold text-[var(--text-primary)]">{c}</span>
                      <span className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">{text}</span>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent-deep)]">
                        {selected ? "Selected" : "Choose"}
                        {selected ? (
                          <Check className="size-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowRight
                            className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    </button>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        id="contact-form"
        className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-section)]/60 section-y"
      >
        <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <ContactForm category={category} onCategoryChange={setCategory} />
          </div>
          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-24">
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)]">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Worth including</p>
                <h3 key={category} className="animate-swap font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
                  {category}
                </h3>
                <ul className="mt-4 space-y-3" aria-live="polite">
                  {TOPICS[category].include.map((tip) => (
                    <li key={tip} className="flex gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
