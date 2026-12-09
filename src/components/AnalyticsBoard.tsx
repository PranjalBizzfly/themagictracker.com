import React from "react";
import { Reveal } from "./MotionPrimitives";

const KPIS = [
  ["Assets", "1,284"],
  ["Allocated", "72%"],
  ["Due this week", "6"],
];
const BARS = [44, 62, 50, 74, 58, 86, 70, 92];
const STATUS = [
  ["Allocated", 72],
  ["Available", 19],
  ["Maintenance", 9],
] as const;

/* A reporting view built in HTML, with sample figures. Not a product screenshot. */
export function AnalyticsBoard() {
  return (
    <Reveal variant="media" className="w-full">
      <figure className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-[var(--shadow-elevated)] sm:p-5">
        <figcaption className="flex items-center justify-between gap-3">
          <span className="text-sm font-bold text-[var(--text-primary)]">Reporting Overview</span>
          <span className="rounded-full border border-dashed border-[var(--border-strong)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
            Illustrative Data
          </span>
        </figcaption>
        <dl className="grid grid-cols-3 gap-2">
          {KPIS.map(([k, v]) => (
            <div key={k} className="rounded-xl bg-[var(--bg-section)] p-2.5 sm:p-3">
              <dt className="text-[11px] leading-tight text-[var(--text-muted)]">{k}</dt>
              <dd className="font-display text-lg font-extrabold text-[var(--text-primary)] sm:text-2xl">{v}</dd>
            </div>
          ))}
        </dl>
        <div aria-hidden="true" className="rounded-xl border border-[var(--border-subtle)] p-3">
          <p className="mb-2 text-xs font-semibold text-[var(--text-secondary)]">Services completed</p>
          <div className="flex h-24 items-end gap-1.5 sm:h-28">
            {BARS.map((h, i) => (
              <span
                key={i}
                className="board-bar flex-1 rounded-t-md bg-[linear-gradient(180deg,var(--brand-blue),color-mix(in_srgb,var(--brand-blue)_25%,transparent))] last:bg-[linear-gradient(180deg,var(--accent),color-mix(in_srgb,var(--accent)_30%,transparent))]"
                style={{ height: `${h}%`, animationDelay: `${i * 0.18}s` }}
              />
            ))}
          </div>
        </div>
        <ul className="space-y-1.5">
          {STATUS.map(([label, pct]) => (
            <li key={label} className="grid grid-cols-[6.5rem_1fr_2.5rem] items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span>{label}</span>
              <span className="h-2 overflow-hidden rounded-full bg-[var(--bg-muted)]">
                <span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${pct}%` }} />
              </span>
              <span className="text-right font-semibold text-[var(--text-primary)]">{pct}%</span>
            </li>
          ))}
        </ul>
      </figure>
    </Reveal>
  );
}
