"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { AlertTriangle, ArrowRight, Check, ScanLine } from "lucide-react";
import { TiltStage } from "./TiltStage";
import { Reveal, usePrefersReducedMotion } from "./MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";

type Phase = "ready" | "scanning" | "found";
type View = "details" | "report";

const STEPS: { id: Phase; title: string; detail: string }[] = [
  { id: "ready", title: "Stick A Label On The Asset", detail: "Generate QR labels one at a time or in batches and print them." },
  { id: "scanning", title: "Point Any Phone Camera At It", detail: "The scan opens in the browser, so there is nothing to install." },
  { id: "found", title: "See The Asset Or Report A Problem", detail: "Field staff can also use the Android app for faster scanning and photos." },
];

const DETAILS = [
  ["Asset tag", "LAP-0412"],
  ["Assigned to", "Priya S. · Finance"],
  ["Location", "HQ · Floor 2"],
  ["Status", "Allocated"],
];

export function ScanExperience() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [view, setView] = useState<View>("details");
  const reduced = usePrefersReducedMotion();
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const scan = () => {
    window.clearTimeout(timer.current);
    setView("details");
    if (reduced) return setPhase("found");
    setPhase("scanning");
    timer.current = window.setTimeout(() => setPhase("found"), 1600);
  };

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-5 lg:col-span-5">
        <Reveal as="ol" variant="stagger" className="space-y-3">
          {STEPS.map((s, i) => (
            <li
              key={s.id}
              aria-current={phase === s.id ? "step" : undefined}
              className={`flex gap-3.5 rounded-2xl border p-4 transition-colors motion-reduce:transition-none ${
                phase === s.id ? "border-[var(--accent)] bg-[var(--bg-card)]" : "border-[var(--border-subtle)]"
              }`}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] font-mono text-sm font-bold text-[var(--accent-deep)]">
                {i + 1}
              </span>
              <span>
                <span className="block text-[15px] font-bold text-[var(--text-primary)]">{s.title}</span>
                <span className="block text-sm leading-relaxed text-[var(--text-secondary)]">{s.detail}</span>
              </span>
            </li>
          ))}
        </Reveal>
        <Link href="/features/browser-qr-camera-scanning" className="link-underline inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[var(--accent-deep)]">
          How Browser Scanning Works <ArrowRight className="size-4" />
        </Link>
      </div>

      <Reveal variant="media" className="min-w-0 lg:col-span-7">
        <div className="relative isolate">
        <TiltStage>
          <div className="grid grid-cols-1 items-center justify-items-center gap-5 py-2 [transform-style:preserve-3d] sm:grid-cols-2">
            {/* Printed label */}
            <div className="scan-label relative w-full max-w-[15rem] rounded-2xl border border-slate-200 bg-[#ffffff] p-5 text-center text-[#0a1d3c] shadow-[var(--shadow-elevated)]">
              <QRCodeSVG
                value={`${SITE_CONFIG.domain}/features/browser-qr-camera-scanning`}
                size={150}
                fgColor="#0a1d3c"
                className="mx-auto h-auto w-32 sm:w-[150px]"
                title="Example Asset Label. Scanning It Opens Our Browser Scanning Page."
              />
              <p className="mt-3 font-mono text-sm font-bold !text-[#0a1d3c]">LAP-0412</p>
              <p className="text-xs text-[#475569]">ThinkPad T14</p>
              {phase === "scanning" && <span aria-hidden="true" className="scan-beam" />}
            </div>

            {/* Phone */}
            <div className="scan-phone w-full max-w-[16rem] rounded-[2rem] border-4 border-[#0a1d3c] bg-[var(--bg-card)] p-3 shadow-[var(--shadow-elevated)] dark:border-slate-600">
              <div aria-hidden="true" className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-[var(--border-strong)]" />
              <div className="flex min-h-[17rem] flex-col" aria-live="polite">
                {phase !== "found" ? (
                  <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                    <ScanLine aria-hidden="true" className={`size-12 text-[var(--accent-deep)] ${phase === "scanning" ? "motion-safe:animate-pulse" : ""}`} />
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {phase === "scanning" ? "Reading label…" : "Camera ready"}
                    </p>
                  </div>
                ) : (
                  <div className="animate-swap flex flex-1 flex-col gap-2.5">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[var(--accent-deep)]">
                      <Check aria-hidden="true" className="size-4" /> ThinkPad T14
                    </p>
                    <div className="grid grid-cols-2 gap-1 rounded-lg bg-[var(--bg-muted)] p-1">
                      {(["details", "report"] as View[]).map((v) => (
                        <button
                          key={v}
                          type="button"
                          aria-pressed={view === v}
                          onClick={() => setView(v)}
                          className={`min-h-9 rounded-md text-xs font-semibold ${view === v ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm" : "text-[var(--text-secondary)]"}`}
                        >
                          {v === "details" ? "Asset" : "Report Problem"}
                        </button>
                      ))}
                    </div>
                    {view === "details" ? (
                      <dl className="space-y-1.5">
                        {DETAILS.map(([k, v]) => (
                          <div key={k} className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5">
                            <dt className="text-[11px] text-[var(--text-muted)]">{k}</dt>
                            <dd className="text-[13px] font-semibold text-[var(--text-primary)]">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <div className="space-y-2 rounded-lg border border-[var(--border-subtle)] p-3 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                        <AlertTriangle aria-hidden="true" className="size-5 text-[#c2410c]" />
                        <p>Someone notices a cracked screen and reports it from the label, so the report is tied to the right asset.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <button type="button" onClick={scan} disabled={phase === "scanning"} className="btn-primary mt-3 w-full justify-center disabled:opacity-60">
                {phase === "found" ? "Scan Again" : "Scan The Label"}
              </button>
            </div>
          </div>
        </TiltStage>
        </div>
        <p className="mt-3 text-center text-xs text-[var(--text-muted)]">
          Illustrative walkthrough with example data, not a screenshot of the product.
        </p>
      </Reveal>
    </div>
  );
}
