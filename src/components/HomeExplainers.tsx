"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, FileText, Fingerprint, MapPin, Wallet, Wrench } from "lucide-react";
import { Reveal } from "./MotionPrimitives";
import { QRCodeSVG } from "qrcode.react";
import { Photo } from "./Photo";
import { SITE_CONFIG } from "@/data/site";

const RECORD = [
  { icon: Fingerprint, title: "Identity", detail: "Asset tag, name, serial number, category, brand and your own custom fields.", sample: "Tag LT-0142 · Serial 7XK2N41 · Laptop" },
  { icon: MapPin, title: "Custody And Place", detail: "Who holds it, which department, and the site, floor or room it sits in.", sample: "Held by Priya S. · Finance · Floor 3" },
  { icon: Wrench, title: "Service History", detail: "Scheduled maintenance, repairs, vendors and what each one cost.", sample: "Serviced in March · Next due in September" },
  { icon: Wallet, title: "Value", detail: "Purchase date, cost and, on paid plans, depreciated book value.", sample: "Bought January 2024 · Book value falling yearly" },
  { icon: FileText, title: "Evidence", detail: "Condition photos and a history of changes. Document storage is on paid plans.", sample: "3 condition photos · 12 changes logged" },
];

/* Desktop positions of the five facts around the record, in a 1200 x 520 box. */
const SPOKES = [
  { place: "lg:col-start-1 lg:row-start-1", path: "M600 260 C 480 260, 470 80, 360 80" },
  { place: "lg:col-start-1 lg:row-start-2", path: "M600 260 L 360 260" },
  { place: "lg:col-start-1 lg:row-start-3", path: "M600 260 C 480 260, 470 440, 360 440" },
  { place: "lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:self-center", path: "M600 260 C 720 260, 730 170, 840 170" },
  { place: "lg:col-start-3 lg:row-start-2 lg:row-span-2 lg:self-center", path: "M600 260 C 720 260, 730 350, 840 350" },
];

export function AssetRecordSection() {
  const [active, setActive] = useState(0);
  return (
    <section className="tex-grid section-y">
      <div className="container-x">
        <Reveal variant="group" className="mx-auto mb-10 max-w-[820px] space-y-4 text-center">
          <span className="eyebrow-pill">
            <span className="eyebrow-dot" />
            Asset Tracking, Explained
          </span>
          <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
            One Record That <span className="text-gradient">Follows Each Asset</span>
          </h2>
          <p className="section-lead text-[var(--text-secondary)]">
            Asset tracking means knowing what you own, where it is, who has it and what has happened to
            it. It differs from stock control: you follow individual items you keep, such as a specific
            laptop, rather than quantities you use up.
          </p>
        </Reveal>

        <div className="relative mx-auto max-w-[1200px]">
          <svg aria-hidden="true" viewBox="0 0 1200 520" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full lg:block">
            {SPOKES.map((s) => (
              <path key={s.path} d={s.path} className={`record-line dash-flow${SPOKES.indexOf(s) === active ? " is-on" : ""}`} />
            ))}
          </svg>
          <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:h-[520px] lg:grid-cols-[30%_40%_30%] lg:grid-rows-3 lg:items-center lg:gap-0">
            <Reveal variant="media" className="justify-self-center sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1">
              <div className="record-core w-[17rem] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 text-center shadow-[var(--shadow-elevated)]">
                <div className="mx-auto w-fit rounded-2xl border border-[var(--border-subtle)] bg-[#ffffff] p-3">
                  <QRCodeSVG value={`${SITE_CONFIG.domain}/?demo=LT-0142`} size={112} level="M" bgColor="#ffffff" fgColor="#0b1b33" />
                </div>
                <p className="mt-3 font-mono text-xs font-bold text-[var(--accent-deep)]">LT-0142</p>
                <p className="font-display text-lg font-extrabold text-[var(--text-primary)]">Laptop · Finance</p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">Example record</p>
                <p key={active} aria-live="polite" className="record-sample mt-3 rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-xs font-semibold text-[var(--accent-deep)]">
                  {RECORD[active].title}: {RECORD[active].sample}
                </p>
              </div>
            </Reveal>
            {RECORD.map((r, i) => (
              <div key={r.title} className={`${SPOKES[i].place} sm:max-lg:last:col-span-2`}>
                <Reveal delayMs={i * 80}>
                  <div
                    role="button"
                    tabIndex={0}
                    aria-pressed={active === i}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`card-enterprise record-card flex cursor-pointer items-start gap-3.5 p-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${active === i ? "is-on" : ""}`}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                      <r.icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)]">{r.title}</h3>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{r.detail}</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-[680px] text-center text-[15px] leading-relaxed text-[var(--text-secondary)]">
          A spreadsheet can list assets, but it only knows what somebody last typed. A shared record with a
          label on the item gives people a quick way to check it where the equipment actually is.{" "}
          <Link href="/glossary" className="link-underline font-semibold text-[var(--accent-deep)]">
            Learn the terms in our glossary
          </Link>
        </p>
      </div>
    </section>
  );
}

const QUESTIONS = [
  { q: "“Who Has The Spare Projector?”", a: "Open the asset and check its current allocation, then follow earlier hand-overs and returns.", link: "See allocations", href: "/platform/asset-allocations" },
  { q: "“Is Anything Due For Service This Week?”", a: "Recurring schedules show what is coming up and what has slipped, with a technician against each task.", link: "See maintenance", href: "/platform/preventive-maintenance" },
  { q: "“Is This One Worth Repairing Again?”", a: "Compare the repair and service costs logged on the asset with what you paid for it.", link: "See repairs", href: "/platform/repairs-management" },
  { q: "“Can We Show The Auditor It Exists?”", a: "Run an audit cycle, verify items by scanning their labels and follow up on what is missing.", link: "See field audits", href: "/platform/field-audits-and-audit-cycles" },
];

export function EverydayQuestionsSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section-y">
      <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Reveal variant="group" className="space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              In Practice
            </span>
            <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
              Everyday Questions, <span className="text-gradient">Answered From The Record</span>
            </h2>
          </Reveal>
          <Reveal variant="media">
            <Photo name="warehouse" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[16/10] sm:aspect-[21/9] lg:aspect-[16/10]" />
          </Reveal>
        </div>
        <ol className="border-t border-[var(--border-subtle)]">
          {QUESTIONS.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-[var(--border-subtle)]">
                <Reveal delayMs={i * 60}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`everyday-q-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] lg:py-8"
                    >
                      <span className={`font-display text-2xl font-extrabold leading-tight tracking-tight transition-colors sm:text-3xl ${isOpen ? "text-[var(--accent-deep)]" : "text-[var(--text-primary)]"}`}>
                        {item.q}
                      </span>
                      <ChevronDown aria-hidden="true" className={`size-6 shrink-0 text-[var(--accent-deep)] transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  </h3>
                  <div id={`everyday-q-${i}`} role="region" className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-xl pb-3 text-base leading-relaxed text-[var(--text-secondary)]">{item.a}</p>
                      <Link href={item.href} tabIndex={isOpen ? 0 : -1} className="group mb-6 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-deep)]">
                        {item.link} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
