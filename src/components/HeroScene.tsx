"use client";

import React, { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { CheckCircle2, RotateCcw, ScanLine, Wrench } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { usePrefersReducedMotion } from "./MotionPrimitives";

/* Sample records for the scan demo. Clearly illustrative (labelled "Demo"). */
const SCAN_SAMPLES = [
  { tag: "LT-0142", name: "Laptop · Finance", status: "Assigned", service: "Battery check · in 5 days" },
  { tag: "PR-0031", name: "Printer · Floor 2", status: "In service", service: "Printer service · in 2 days" },
  { tag: "FL-0007", name: "Forklift · Warehouse B", status: "Checked out", service: "Safety inspection · Friday" },
];

/* How long each step shows: aiming at the label → asset found → service scheduled. */
const PHASE_MS = [1900, 1300, 2400];

const card =
  "flex h-full items-center gap-3 rounded-2xl border bg-[var(--bg-card-elevated)] p-3 hero-card-shadow transition-[border-color,translate] duration-500 motion-reduce:transition-none sm:flex-col sm:items-start sm:gap-2.5";
const title = "block text-[12px] font-semibold text-[var(--text-primary)]";
const meta = "mt-0.5 block text-[11px] leading-snug text-[var(--text-muted)]";
const iconBox = "grid size-12 shrink-0 place-items-center rounded-xl transition-colors duration-500 motion-reduce:transition-none";

/**
 * Homepage hero visual: the product preview on a gently tilting 3D stage, wired
 * to three cards that play one story (scan → found → service scheduled). The
 * story runs through the samples once, then rests with a replay control.
 */
export function HeroScene({ children }: { children: React.ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [scanIndex, setScanIndex] = useState(0);
  const [phase, setPhase] = useState(0);
  const [inView, setInView] = useState(true);
  const [done, setDone] = useState(false);

  // Pointer tilt + gentle scroll tilt, written straight to CSS variables.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduced || !window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) return;
    let frame = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      frame = 0;
      const scrollTilt = Math.min(window.scrollY / 160, 3);
      stage.style.setProperty("--ry", `${(px * 3).toFixed(2)}deg`);
      stage.style.setProperty("--rx", `${(-py * 2 + 1 + scrollTilt).toFixed(2)}deg`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      px = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 1.2)));
      py = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 1.2)));
      schedule();
    };
    const onLeave = () => {
      px = 0;
      py = 0;
      schedule();
    };
    apply();
    const section = stage.closest("section") ?? stage;
    section.addEventListener("pointermove", onMove as EventListener);
    section.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove as EventListener);
      section.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", schedule);
      stage.style.removeProperty("--rx");
      stage.style.removeProperty("--ry");
    };
  }, [reduced]);

  // Don't run the story while the hero is scrolled out of view.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Scan → asset found → service scheduled, then the next label.
  useEffect(() => {
    if (reduced || !inView || done) return;
    const id = window.setTimeout(() => {
      if (phase < 2) {
        setPhase(phase + 1);
      } else if (scanIndex < SCAN_SAMPLES.length - 1) {
        setPhase(0);
        setScanIndex(scanIndex + 1);
      } else {
        setDone(true);
      }
    }, PHASE_MS[phase]);
    return () => window.clearTimeout(id);
  }, [phase, scanIndex, reduced, inView, done]);

  const replay = () => {
    setScanIndex(0);
    setPhase(0);
    setDone(false);
  };

  const sample = SCAN_SAMPLES[scanIndex];
  const step = reduced ? 2 : phase;
  const found = step >= 1;
  const scheduled = step >= 2;
  const playing = !reduced && !done;
  // The active card lifts; the others stay still.
  const border = (i: number) =>
    step === i ? "border-[var(--accent)] -translate-y-1 motion-reduce:translate-y-0" : "border-[var(--border-subtle)]";

  return (
    <div className="scene-3d relative">
      {/* Where the whole assembly meets the "floor". */}
      <div aria-hidden="true" className="hero-floor" />

      <div ref={stageRef} className="tilt-stage relative">
        {/* The real product preview */}
        <div className="preserve-3d relative">
          <span aria-hidden="true" className="hero-back-plate" />
          <div className="hero-window relative [transform:translateZ(0)]">{children}</div>
        </div>

        {/* The story, in order. Overlaps only the preview's bottom margin. */}
        <div
          role="img"
          aria-label={`Demo: scanning a QR asset label finds ${sample.tag}, ${sample.name}, ${sample.status}, and a service is scheduled: ${sample.service}.`}
          className="preserve-3d relative sm:px-3"
        >
          {/* Connector: runs from the preview into each step, filling as the story advances. */}
          <div aria-hidden="true" className="relative h-8 [transform:translateZ(12px)]">
            {/* Port on the window's lower edge, where the story is wired in. */}
            <span className="absolute -top-1 left-9 h-2 w-6 -translate-x-1/2 rounded-full border border-[var(--accent)] bg-[var(--bg-card-elevated)] sm:left-[16.66%]" />
            <span className="absolute left-9 top-1 h-7 w-0.5 -translate-x-1/2 bg-[var(--accent)] sm:left-[16.66%] sm:h-3" />
            <span className="absolute inset-x-[16.66%] top-4 hidden h-0.5 bg-[var(--text-muted)]/45 sm:block">
              <span
                className="block h-full origin-left bg-[var(--accent)] transition-transform duration-700 motion-reduce:transition-none"
                style={{ transform: `scaleX(${step / 2})` }}
              />
            </span>
            {["16.66%", "50%", "83.34%"].map((left, i) => (
              <span
                key={left}
                className={`absolute top-4 hidden h-4 w-0.5 -translate-x-1/2 sm:block ${step >= i ? "bg-[var(--accent)]" : "bg-[var(--text-muted)]/45"}`}
                style={{ left }}
              >
                <span className={`absolute -left-[3px] -top-[3px] size-2 rounded-full ring-2 ring-[var(--bg-main)] ${step >= i ? "bg-[var(--accent)]" : "bg-[var(--text-muted)]/45"}`} />
              </span>
            ))}
          </div>
          <ol aria-hidden="true" className="preserve-3d grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* 1. Scan (lead card) */}
            <li className="preserve-3d stagger-rise relative" style={{ "--i": 3 } as React.CSSProperties}>
              <span className={`absolute -bottom-3 left-9 h-3 w-0.5 -translate-x-1/2 sm:hidden ${step >= 1 ? "bg-[var(--accent)]" : "bg-[var(--text-muted)]/45"}`} />
              <div className={`${card} ${border(0)}`} style={{ transform: "translateZ(30px)" }}>
                <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#ffffff] ring-1 ring-[var(--border-subtle)]">
                  <QRCodeSVG value={`${SITE_CONFIG.domain}/?demo=${sample.tag}`} size={36} level="L" bgColor="#ffffff" fgColor="#0b1b33" />
                  {!found && playing && (
                    <span className="scan-line absolute inset-x-1 h-0.5 rounded-full bg-[var(--accent)] shadow-[0_0_10px_2px_rgba(45,212,200,0.7)]" />
                  )}
                  {/* Viewfinder corners close in and turn green once the label is read. */}
                  <span
                    className={`absolute transition-[inset,color] duration-500 motion-reduce:transition-none ${found ? "inset-0.5 text-[#11ada5]" : "inset-0 text-[#0b1b33]/40"}`}
                  >
                    <span className="absolute left-0 top-0 size-2.5 rounded-tl-md border-l-2 border-t-2 border-current" />
                    <span className="absolute right-0 top-0 size-2.5 rounded-tr-md border-r-2 border-t-2 border-current" />
                    <span className="absolute bottom-0 left-0 size-2.5 rounded-bl-md border-b-2 border-l-2 border-current" />
                    <span className="absolute bottom-0 right-0 size-2.5 rounded-br-md border-b-2 border-r-2 border-current" />
                  </span>
                </span>
                <span className="min-w-0">
                  <span className={`${title} inline-flex items-center gap-1`}>
                    <ScanLine className="size-3.5 text-[var(--accent-deep)]" />
                    Scan a label
                  </span>
                  <span className={meta}>{found ? "Label read" : "Reading label…"}</span>
                </span>
              </div>
            </li>

            {/* 2. Asset found */}
            <li className="preserve-3d stagger-rise relative" style={{ "--i": 4 } as React.CSSProperties}>
              <span className={`absolute -bottom-3 left-9 h-3 w-0.5 -translate-x-1/2 sm:hidden ${step >= 2 ? "bg-[var(--accent)]" : "bg-[var(--text-muted)]/45"}`} />
              <div className={`${card} ${border(1)}`} style={{ transform: "translateZ(18px)" }}>
                <span className={`${iconBox} ${found ? "bg-[var(--accent-soft)] text-[var(--accent-deep)]" : "bg-[var(--bg-muted)] text-[var(--text-muted)]"}`}>
                  <CheckCircle2 className="size-5" />
                </span>
                <span key={`${sample.tag}-${found}`} className="animate-swap min-w-0">
                  <span className={title}>{found ? `${sample.tag} found` : "Asset lookup"}</span>
                  <span className={meta}>{found ? `${sample.name} · ${sample.status}` : "Waiting for scan"}</span>
                </span>
              </div>
            </li>

            {/* 3. Service scheduled */}
            <li className="preserve-3d stagger-rise" style={{ "--i": 5 } as React.CSSProperties}>
              <div className={`${card} ${border(2)}`} style={{ transform: "translateZ(18px)" }}>
                <span className={`${iconBox} ${scheduled ? "bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]" : "bg-[var(--bg-muted)] text-[var(--text-muted)]"}`}>
                  <Wrench className="size-5" />
                </span>
                <span key={`${sample.tag}-${scheduled}`} className="animate-swap min-w-0">
                  <span className={title}>{scheduled ? "Service scheduled" : "Maintenance"}</span>
                  <span className={meta}>{scheduled ? sample.service : "Up next"}</span>
                </span>
              </div>
            </li>
          </ol>
        </div>

        {/* Outside the role="img" group so it stays operable. */}
        <div className="mt-3 flex h-8 items-center justify-end gap-3 sm:px-3">
          <span className="text-[11px] font-medium text-[var(--text-muted)]">Illustrative scan demo</span>
          {done && !reduced && (
            <button
              type="button"
              onClick={replay}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] outline-none hover:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Replay
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
