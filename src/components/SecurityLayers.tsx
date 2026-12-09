"use client";

import React, { useEffect, useRef, useState } from "react";
import { Reveal, usePrefersReducedMotion } from "./MotionPrimitives";
import { Building2, History, Lock, UserCheck } from "lucide-react";

const LAYERS = [
  { icon: Lock, title: "Encrypted Connection", detail: "The app and the API are served over HTTPS, so requests are encrypted on the way in.", tag: "Transport" },
  { icon: Building2, title: "Organization Check", detail: "Our server checks every request against your organization before returning any records.", tag: "Isolation" },
  { icon: UserCheck, title: "Role Permissions", detail: "Admins, managers, staff, technicians and auditors each see and act on what their role allows.", tag: "Access" },
  { icon: History, title: "Audit Trail", detail: "Changes are recorded with who made them and when, so you can review them later.", tag: "Accountability" },
];

const CYCLE_MS = 5200;

/**
 * Four security layers as a stack of plates. Select one (or let it cycle) to read what it does
 * in the detail panel. The cycle stops on hover, focus and for reduced motion.
 */
export function SecurityLayers() {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused || !visible) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % LAYERS.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, reduced, visible]);

  const Icon = LAYERS[active].icon;

  return (
    <div
      ref={rootRef}
      className="sec-wrap mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Reveal variant="media" className="relative">
        <ol className="sec-stack relative mx-auto flex max-w-md flex-col gap-3">
          <span aria-hidden="true" className="sec-rail" />
          {LAYERS.map((layer, i) => (
            <li key={layer.title}>
              <button
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-flat=""
                className={`sec-plate group flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left ${
                  active === i ? "sec-plate-on" : ""
                }`}
              >
                <span className="sec-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold text-[var(--text-primary)]">{layer.title}</span>
                  <span className="block text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">{layer.tag}</span>
                </span>
                <layer.icon aria-hidden="true" className="size-5 shrink-0 text-[var(--accent-deep)] transition-transform duration-300 group-hover:scale-110" />
              </button>
            </li>
          ))}
        </ol>
      </Reveal>

      <div aria-live="polite" data-flat="" className="sec-detail relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div aria-hidden="true" className="sec-glow" />
        <div className="relative z-10 flex h-full flex-col">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#7ee8e0]">
              Layer {active + 1} of {LAYERS.length}
            </p>
            <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/75">
              {LAYERS[active].tag}
            </span>
          </div>

          <div key={active} className="animate-swap mt-6 flex items-start gap-5">
            <span className="sec-icon" aria-hidden="true">
              <Icon className="size-7" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-extrabold text-white">{LAYERS[active].title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/80">{LAYERS[active].detail}</p>
            </div>
          </div>

          <div className="mt-auto pt-8">
            <div className="flex gap-2" role="presentation">
              {LAYERS.map((layer, i) => (
                <button
                  key={layer.title}
                  type="button"
                  aria-label={`Show layer ${i + 1}: ${layer.title}`}
                  onClick={() => setActive(i)}
                  className="sec-seg group relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/15"
                >
                  <span
                    className={`absolute inset-y-0 left-0 rounded-full bg-[#2dd4c8] ${i < active ? "w-full" : i === active ? (reduced || paused ? "w-full" : "sec-fill w-full") : "w-0"}`}
                    style={i === active && !reduced && !paused ? ({ "--cycle": `${CYCLE_MS}ms` } as React.CSSProperties) : undefined}
                  />
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-white/60">Select a layer, or let it play through all four.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
