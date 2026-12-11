"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  ClipboardCheck,
  ClipboardList,
  FileText,
  Package,
  QrCode,
  RotateCcw,
  Users,
  Wrench,
} from "lucide-react";
import { Reveal, usePrefersReducedMotion } from "./MotionPrimitives";

interface Module {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  chips: string[];
  href: string;
  panelTitle: string;
  rows: string[][];
}

const MODULES = {
  register: {
    icon: Box,
    title: "Asset Register",
    desc: "Every asset from purchase to disposal: tags, categories, brands, locations and live status, with bulk import and export.",
    chips: ["Tags & QR labels", "Custom fields", "CSV & Excel import"],
    href: "/platform/asset-register",
    panelTitle: "Assets",
    rows: [
      ["LAP-0412", "ThinkPad T14", "Allocated"],
      ["MON-0118", "Dell U2723QE", "Available"],
      ["PRN-0004", "HP LaserJet", "In service"],
    ],
  },
  allocations: {
    icon: Users,
    title: "Allocations",
    desc: "Assign assets to people and departments, see who holds what, and keep a full history of every hand-over and return.",
    chips: ["Hand-over records", "Return check-in", "Department view"],
    href: "/platform/asset-allocations",
    panelTitle: "Who holds what",
    rows: [
      ["Priya S.", "Finance", "2 assets"],
      ["Omar K.", "IT", "3 assets"],
      ["Lena M.", "Operations", "1 asset"],
    ],
  },
  maintenance: {
    icon: Wrench,
    title: "Preventive Maintenance",
    desc: "Schedule service, assign technicians and get reminded before anything is overdue.",
    chips: ["Recurring schedules", "Technician assignment", "Overdue alerts"],
    href: "/platform/preventive-maintenance",
    panelTitle: "Coming up",
    rows: [
      ["Printer service", "Monthly", "In 2 days"],
      ["HVAC filters", "Every 3 months", "In 5 days"],
      ["UPS battery test", "Every 6 months", "In 9 days"],
    ],
  },
  repairs: {
    icon: ClipboardCheck,
    title: "Repairs",
    desc: "Log repair requests by priority, approve estimates, track vendors and costs from request to completion.",
    chips: ["Priority levels", "Estimate approval", "Vendor & cost tracking"],
    href: "/platform/repairs-management",
    panelTitle: "Repair queue",
    rows: [
      ["Cracked screen", "High", "Awaiting approval"],
      ["Fan noise", "Medium", "In progress"],
      ["Loose hinge", "Low", "Completed"],
    ],
  },
  consumables: {
    icon: Package,
    title: "Consumables",
    desc: "Stock levels, low-stock alerts, cost per unit and department usage across every location.",
    chips: ["Stock levels", "Low-stock alerts", "Usage by department"],
    href: "/platform/consumables-tracking",
    panelTitle: "Stock",
    rows: [
      ["Toner cartridges", "12 left", "Reorder at 10"],
      ["A4 paper boxes", "40 left", "Reorder at 15"],
      ["Label rolls", "8 left", "Reorder at 10"],
    ],
  },
  recovery: {
    icon: RotateCcw,
    title: "Recovery",
    desc: "Record losses and damage, follow the investigation, and track what was recovered.",
    chips: ["Incident reports", "Investigation status", "Recovered amounts"],
    href: "/platform/loss-and-damage-recovery",
    panelTitle: "Incidents",
    rows: [
      ["Lost laptop", "Reported", "Investigating"],
      ["Damaged projector", "Insurance claim", "Resolved"],
      ["Missing tablet", "Open", "Investigating"],
    ],
  },
  qr: {
    icon: QrCode,
    title: "QR Labels & Scanning",
    desc: "Generate scannable QR labels for single assets or in batches. Anyone can scan a label with their phone camera, with nothing to install.",
    chips: ["Batch label printing", "Browser scanning", "Android app"],
    href: "/features/qr-label-generation",
    panelTitle: "Label actions",
    rows: [
      ["Single label", "One asset", "Print"],
      ["Batch labels", "A room or office", "Print"],
      ["Phone camera", "Opens the asset", "Scan"],
    ],
  },
  audits: {
    icon: ClipboardList,
    title: "Field Audits",
    desc: "Run scheduled audit cycles and verify physical assets via QR scan.",
    chips: ["Audit cycles", "QR verification", "Discrepancies"],
    href: "/platform/field-audits-and-audit-cycles",
    panelTitle: "Audit cycle",
    rows: [
      ["LAP-0412", "ThinkPad T14", "Verified"],
      ["MON-0118", "Dell U2723QE", "Verified"],
      ["PRN-0004", "HP LaserJet", "Remaining"],
    ],
  },
  reports: {
    icon: FileText,
    title: "Lifecycle Reports",
    desc: "Analyze asset progression from acquisition through allocation to retirement. Reports can also be scheduled as PDF and Excel email attachments.",
    chips: ["Scheduled delivery", "PDF", "Excel"],
    href: "/analytics/asset-lifecycle-reports",
    panelTitle: "Scheduled delivery",
    rows: [
      ["Daily", "PDF & Excel", "Scheduled"],
      ["Weekly", "PDF & Excel", "Scheduled"],
      ["Monthly", "PDF & Excel", "Scheduled"],
    ],
  },
} satisfies Record<string, Module>;

const STAGES: { id: string; title: string; short: string; modules: Module[] }[] = [
  { id: "registration", title: "Asset Registration", short: "Register", modules: [MODULES.register] },
  { id: "qr", title: "QR Identification", short: "Identify", modules: [MODULES.qr] },
  { id: "allocation", title: "Allocation And Tracking", short: "Allocate", modules: [MODULES.allocations] },
  { id: "maintenance", title: "Maintenance And Repairs", short: "Maintain", modules: [MODULES.maintenance, MODULES.repairs] },
  { id: "audits", title: "Audits And Reporting", short: "Audit", modules: [MODULES.audits, MODULES.reports] },
  { id: "lifecycle", title: "Asset Lifecycle Management", short: "Manage", modules: [MODULES.consumables, MODULES.recovery] },
];

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[#7ee8e0]";
const step = (i: number) => String(i + 1).padStart(2, "0");

/* Example data for one module, as light-on-dark rows. `compact` tightens it on short screens. */
function Panel({ module, compact = false }: { module: Module; compact?: boolean }) {
  const short = (classes: string) => (compact ? classes : "");
  return (
    <div
      data-flat=""
      className={`rounded-2xl border border-white/10 bg-white/[0.06] p-4 ${short("[@media(max-height:720px)]:p-2.5")}`}
    >
      <div className={`flex items-center justify-between gap-3 px-1 pb-2.5 ${short("[@media(max-height:720px)]:pb-1.5")}`}>
        <span className="text-[15px] font-bold text-white">{module.panelTitle}</span>
        <span className="shrink-0 rounded-full border border-dashed border-white/30 px-2 py-0.5 text-xs font-semibold text-white/70">
          Example data
        </span>
      </div>
      <ul className={`space-y-2 ${short("[@media(max-height:720px)]:space-y-1")}`}>
        {module.rows.map(([name, detail, status]) => (
          <li
            key={name}
            className={`lc-row flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2 text-sm ${short("[@media(max-height:720px)]:py-1")}`}
          >
            <span className="min-w-0">
              <span className="block font-mono font-semibold text-white">{name}</span>
              <span className="block text-xs text-white/70">{detail}</span>
            </span>
            <span className="whitespace-nowrap rounded-full bg-[#2dd4c8]/15 px-2.5 py-0.5 text-xs font-semibold text-[#7ee8e0]">
              {status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* One stage as a dark glass card. Compact panels are the light-on-dark rows. */
function StageCard({ stage, index }: { stage: (typeof STAGES)[number]; index: number }) {
  /* A stage with two modules shows one at a time, so every card stays the same height. */
  const [pick, setPick] = useState(0);
  const shown = stage.modules.length > 1 ? [stage.modules[pick]] : stage.modules;
  return (
    <div className="cf-face">
      <span aria-hidden="true" className="cf-ghost">{step(index)}</span>
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#7ee8e0]">
          Stage {step(index)} / {step(STAGES.length - 1)}
        </p>
        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/75">
          {stage.short}
        </span>
      </div>
      <h3 id={`lc-title-${stage.id}`} className="font-display mt-3 text-2xl font-extrabold text-white sm:text-3xl">
        {stage.title}
      </h3>
      {stage.modules.length > 1 && (
        <div role="group" aria-label={`${stage.title} modules`} className="cf-sub mt-4">
          {stage.modules.map((m, i) => (
            <button
              key={m.href}
              type="button"
              aria-pressed={pick === i}
              onClick={(e) => { e.stopPropagation(); setPick(i); }}
              className={`${focusRing} cf-sub-btn ${pick === i ? "cf-sub-on" : ""}`}
            >
              <m.icon className="size-4" />
              {m.title}
            </button>
          ))}
        </div>
      )}
      <div className="mt-5">
        {shown.map((module) => {
          const Icon = module.icon;
          return (
            <div key={module.href} className="cf-module grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="cf-icon" aria-hidden="true">
                    <Icon className="size-5" />
                  </span>
                  <Link
                    href={module.href}
                    className={`${focusRing} group inline-flex items-center gap-2 rounded text-lg font-bold text-white transition-colors hover:text-[#7ee8e0]`}
                  >
                    {module.title}
                    <ArrowRight aria-hidden="true" className="size-4 text-[#7ee8e0] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
                <p className="text-[15px] leading-relaxed text-white/80">{module.desc}</p>
                <ul className="flex flex-wrap gap-2">
                  {module.chips.map((chip) => (
                    <li key={chip} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[13px] font-medium text-white/90">
                      <Check aria-hidden="true" className="size-3.5 text-[#7ee8e0]" />
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
              <Panel module={module} compact />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LifecycleStackSection() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef<{ x: number } | null>(null);
  const last = STAGES.length - 1;

  const n = STAGES.length;
  const go = (i: number) => setActive(((i % n) + n) % n);

  const onKey = (e: React.KeyboardEvent) => {
    const next =
      e.key === "ArrowRight" ? (active + 1) % n
      : e.key === "ArrowLeft" ? (active - 1 + n) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="features" className="cf-section section-y">
      <div className="container-x">
        <Reveal variant="group" className="mx-auto mb-8 max-w-[900px] space-y-3 text-center">
          <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
            Everything An Asset Goes Through
          </h2>
          <p className="section-lead text-balance text-[var(--text-secondary)]">
            One place for the whole lifecycle, so nothing lives in a spreadsheet, an inbox or
            someone&apos;s memory.
          </p>
        </Reveal>

        <div role="tablist" aria-label="Lifecycle stages" onKeyDown={onKey} className="cf-tabs mx-auto mb-8 grid max-w-4xl grid-cols-3 gap-2 sm:grid-cols-6">
          {STAGES.map((stage, i) => (
            <button
              key={stage.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`lc-tab-${stage.id}`}
              aria-controls={`lc-${stage.id}`}
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              onClick={() => go(i)}
              className={`cf-tab ${active === i ? "cf-tab-on" : ""} ${focusRing}`}
            >
              <span className="font-mono text-xs opacity-70">{step(i)}</span>
              <span className="text-[13px] font-bold">{stage.short}</span>
            </button>
          ))}
        </div>

        <div
          className="cf-stage"
          onPointerDown={(e) => { drag.current = { x: e.clientX }; }}
          onPointerUp={(e) => {
            const d = drag.current;
            drag.current = null;
            if (!d) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 60) go(active + (dx < 0 ? 1 : -1));
          }}
        >
          <div className="cf-track" data-reduced={reduced ? "" : undefined}>
            {STAGES.map((stage, i) => {
              let o = i - active;
              if (o > n / 2) o -= n;
              else if (o < -n / 2) o += n;
              const isActive = o === 0;
              return (
                <article
                  key={stage.id}
                  id={`lc-${stage.id}`}
                  role="tabpanel"
                  aria-labelledby={`lc-title-${stage.id}`}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  data-active={isActive ? "" : undefined}
                  className="cf-card"
                  style={{ "--o": o, "--a": Math.abs(o) } as React.CSSProperties}
                  onClick={() => { if (!isActive) go(i); }}
                >
                  <StageCard stage={stage} index={i} />
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button type="button" aria-label="Previous stage" onClick={() => go(active - 1)} className={`cf-arrow ${focusRing}`}>
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex items-center gap-2" aria-hidden="true">
            {STAGES.map((s, i) => (
              <span key={s.id} className={`cf-dot ${i === active ? "cf-dot-on" : ""}`} />
            ))}
          </div>
          <button type="button" aria-label="Next stage" onClick={() => go(active + 1)} className={`cf-arrow ${focusRing}`}>
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
