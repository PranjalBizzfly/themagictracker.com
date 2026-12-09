import React from "react";
import Link from "next/link";
import { History, QrCode, TrendingDown, ClipboardCheck, CheckCircle2 } from "lucide-react";
import {
  AnimatedDepreciationChart,
  AnimatedProgressBar,
  CountUp,
  Reveal,
} from "@/components/MotionPrimitives";
import { LoopVideo } from "@/components/LoopVideo";

export function BuiltForMovementSection() {
  return (
    <section className="surface-tint section-y">
      <div className="container-x">
        <Reveal variant="group" className="text-center max-w-[720px] mx-auto mb-8 space-y-3">
          <span className="eyebrow-pill">
            <span className="eyebrow-dot" />
            Built For Movement
          </span>
          <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
            Built For The Way Assets Actually Move
          </h2>
          <p className="text-[13px] text-[var(--text-muted)]">Previews show example data</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: Every change, on record */}
          <Reveal delayMs={0} className="h-full lg:col-span-5 lg:row-span-3">
          <Link href="/analytics/unchangeable-activity-log" className="card-enterprise p-6 sm:p-7 group flex flex-col gap-8 h-full">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center">
                <History className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display card-h3 text-[var(--text-primary)] group-hover:text-[var(--accent-deep)]">
                  Every Change, On Record
                </h3>
                <p className="text-sm sm:text-[15px] text-[var(--text-muted)]">
                  Full history of edits, assignments, and QR scans
                </p>
              </div>
            </div>
            <ol className="flex flex-1 flex-col justify-center text-sm sm:text-[15px]">
              {[
                ["01", "Assigned LAP-0412 to Priya S. (Finance)"],
                ["02", "Completed monthly Printer service"],
                ["03", "Verified MON-0118 via QR field scan"],
              ].map(([num, label]) => (
                <li key={num} className="group/row relative flex items-center gap-4 pb-4 last:pb-0 lg:pb-14">
                  <span aria-hidden="true" className="absolute left-5 top-[calc(50%-0.75rem)] lg:top-[calc(50%-1.75rem)] h-full w-px bg-[var(--border-strong)] group-last/row:hidden" />
                  <span className="relative w-10 h-10 shrink-0 rounded-full bg-[var(--accent-soft)] font-mono font-bold text-[var(--accent-deep)] flex items-center justify-center">
                    {num}
                  </span>
                  <span className="flex-1 p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-medium">
                    {label}
                  </span>
                </li>
              ))}
            </ol>
          </Link>
          </Reveal>

          {/* Card 2: Scan any label */}
          <Reveal delayMs={60} className="h-full lg:col-span-7">
          <Link href="/features/browser-qr-camera-scanning" className="card-enterprise p-6 sm:p-7 grid gap-5 md:grid-cols-2 md:items-center group h-full">
            <div className="flex items-start gap-3">
              <span className="shrink-0 w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center">
                <QrCode className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display card-h3 text-[var(--text-primary)] group-hover:text-[var(--accent-deep)]">
                  Scan Any Label
                </h3>
                <p className="text-sm sm:text-[15px] text-[var(--text-muted)]">
                  Any phone camera in the browser, or faster in the Android app
                </p>
              </div>
            </div>
            <LoopVideo
              slot="qrScanning"
              className="aspect-[16/7] w-full min-w-0 rounded-2xl object-cover"
              fallback={
            <div className="p-4 rounded-2xl bg-[var(--bg-section)] border border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-[var(--text-muted)]">AST-0901</div>
                <div className="font-display text-base font-bold text-[var(--text-primary)] mt-0.5">
                  MacBook Pro 16
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-deep)] mt-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Asset verified</span>
                </div>
              </div>
              <span className="w-14 h-14 rounded-xl bg-white border border-[var(--border-subtle)] flex items-center justify-center text-[#0a1d3c] shrink-0">
                <QrCode className="w-8 h-8" />
              </span>
            </div>
              }
            />
          </Link>
          </Reveal>

          {/* Card 3: Value over time */}
          <Reveal delayMs={120} className="h-full lg:col-span-7">
          <Link href="/platform/depreciation-and-gst-credit" className="card-enterprise p-6 sm:p-7 grid gap-5 md:grid-cols-2 md:items-center group h-full">
            <div className="flex items-start gap-3">
              <span className="shrink-0 w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center">
                <TrendingDown className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display card-h3 text-[var(--text-primary)] group-hover:text-[var(--accent-deep)]">
                  Value Over Time
                </h3>
                <p className="text-sm sm:text-[15px] text-[var(--text-muted)]">
                  Book values and depreciation without a formula
                </p>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
              <AnimatedDepreciationChart />
            </div>
          </Link>
          </Reveal>

          {/* Card 4: Audits that finish */}
          <Reveal delayMs={180} className="h-full lg:col-span-7">
          <Link href="/platform/field-audits-and-audit-cycles" className="card-enterprise p-6 sm:p-7 grid gap-5 md:grid-cols-2 md:items-center group h-full">
            <div className="flex items-start gap-3">
              <span className="shrink-0 w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display card-h3 text-[var(--text-primary)] group-hover:text-[var(--accent-deep)]">
                  Audits That Finish
                </h3>
                <p className="text-sm sm:text-[15px] text-[var(--text-muted)]">
                  Track verified equipment and flag discrepancies in the field
                </p>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[var(--bg-section)] border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center justify-between text-[15px] font-bold text-[var(--text-primary)]">
                <span>Current audit cycle</span>
                <span className="text-[var(--accent-deep)]">
                  <CountUp end={68} suffix="%" />
                </span>
              </div>
              <AnimatedProgressBar percent={68} />
              <div className="flex items-center justify-between text-[13.5px] text-[var(--text-muted)]">
                <span>
                  <CountUp end={412} /> of 604 verified
                </span>
                <span className="text-[#c2410c] font-semibold">7 flagged</span>
              </div>
            </div>
          </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
