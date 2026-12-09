"use client";

import React, { useEffect, useRef, useState } from "react";
import { QrCode, Wrench, CheckCircle2, ClipboardList } from "lucide-react";
import { CountUp, usePrefersReducedMotion } from "@/components/MotionPrimitives";

type TabId = "overview" | "assets" | "maintenance" | "requests";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "assets", label: "Assets" },
  { id: "maintenance", label: "Maintenance" },
  { id: "requests", label: "Requests" },
];

/* How long each tab shows before the preview advances on its own. */
const AUTOPLAY_MS = 6000;

export function OverviewMockup() {
  const [tab, setTab] = useState<TabId>("overview");
  // Autoplay runs through the tabs once, or stops as soon as the visitor picks one.
  const [stopped, setStopped] = useState(false);
  // Counters and bars animate on first view only, not on every return to Overview.
  const [seenOverview, setSeenOverview] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [cycle, setCycle] = useState(0);
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    overview: null,
    assets: null,
    maintenance: null,
    requests: null,
  });

  const autoplay = !reduced && !stopped && !paused && inView;

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => {
      const next = (TABS.findIndex((t) => t.id === tab) + 1) % TABS.length;
      setSeenOverview(true);
      setTab(TABS[next].id);
      setCycle((c) => c + 1);
      if (next === 0) setStopped(true);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, tab, cycle]);

  const pick = (id: TabId) => {
    setStopped(true);
    if (id !== tab) setSeenOverview(true);
    setTab(id);
  };

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const index = TABS.findIndex((t) => t.id === tab);
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    if (next < 0) return;
    e.preventDefault();
    pick(TABS[next].id);
    tabRefs.current[TABS[next].id]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Gradient rim and deep shadow lift the window off the page. */}
      <div className="hero-enter rounded-[1.4rem] bg-[linear-gradient(160deg,rgba(29,78,216,0.35),rgba(17,173,165,0.12)_40%,rgba(17,173,165,0.4))] p-px shadow-[0_40px_80px_-32px_rgba(10,29,60,0.35),0_12px_28px_-18px_rgba(10,29,60,0.25)] dark:shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8),0_0_60px_-30px_rgba(45,212,200,0.35)]">
      <div className="overflow-hidden rounded-[calc(1.4rem-1px)] bg-[var(--bg-card)]">
      {/* Top Window Chrome */}
      <div className="px-4 py-3 bg-[var(--bg-section)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="hidden min-[360px]:block w-2.5 h-2.5 rounded-full bg-[var(--border-subtle)]" />
          <span className="hidden min-[360px]:block w-2.5 h-2.5 rounded-full bg-[var(--border-subtle)]" />
          <span className="hidden min-[360px]:block w-2.5 h-2.5 rounded-full bg-[var(--border-subtle)]" />
          <span className="ml-1 sm:ml-2 whitespace-nowrap text-xs min-[375px]:text-[13px] font-semibold text-[var(--text-primary)]">Workspace Preview</span>
          <span className="whitespace-nowrap rounded-full border border-dashed border-[var(--border-strong)] px-1.5 min-[375px]:px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
            Demo data
          </span>
        </div>
        <div
          role="tablist"
          aria-label="Workspace preview"
          className="flex flex-wrap items-center gap-0.5 sm:gap-1 bg-[var(--bg-card)] p-0.5 rounded-lg border border-[var(--border-subtle)]"
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              ref={(node) => {
                tabRefs.current[t.id] = node;
              }}
              type="button"
              role="tab"
              id={`preview-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="preview-panel"
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => pick(t.id)}
              onKeyDown={onTabKeyDown}
              className={`px-1.5 min-[375px]:px-2 sm:px-2.5 py-1 pointer-coarse:min-h-9 rounded-md text-[11px] min-[375px]:text-xs font-medium transition-colors duration-200 motion-reduce:transition-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                tab === t.id
                  ? "bg-[var(--acc-fill)] text-[var(--acc-fill-fg)]"
                  : "text-[var(--text-secondary)] dark:text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:hover:text-[var(--text-primary)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Autoplay progress: shows when the preview will move to the next tab. */}
      <div className="h-0.5 bg-[var(--border-subtle)]" aria-hidden="true">
        {autoplay && (
          <div
            key={`${tab}-${cycle}`}
            className="h-full bg-[var(--accent)] animate-progress"
            style={{ "--progress-duration": `${AUTOPLAY_MS}ms` } as React.CSSProperties}
          />
        )}
      </div>

      {/* Body */}
      <div
        key={tab}
        id="preview-panel"
        role="tabpanel"
        aria-labelledby={`preview-tab-${tab}`}
        className="p-4 sm:p-6 space-y-4 sm:space-y-5 animate-swap xl:min-h-[21rem]"
      >
        {tab === "overview" && (
          <>
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-[var(--text-primary)]">Overview</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                This month
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="min-w-0 p-2 sm:p-3 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">Total assets</div>
                <div className="font-display text-lg sm:text-2xl xl:text-[28px] font-extrabold text-[var(--text-primary)] mt-0.5 tabular-nums">
                  {seenOverview ? "1,284" : <CountUp end={1284} durationMs={1200} />}
                </div>
                <div className="text-[11px] font-medium text-[var(--accent-deep)] mt-0.5">+38 this month</div>
              </div>
              <div className="min-w-0 p-2 sm:p-3 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">Allocated</div>
                <div className="font-display text-lg sm:text-2xl xl:text-[28px] font-extrabold text-[var(--accent-deep)] mt-0.5 tabular-nums">
                  {seenOverview ? "72%" : <CountUp end={72} suffix="%" durationMs={1200} />}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">924 in use</div>
              </div>
              <div className="min-w-0 p-2 sm:p-3 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">Portfolio value</div>
                <div className="font-display text-lg sm:text-2xl xl:text-[28px] font-extrabold text-[var(--text-primary)] mt-0.5 tabular-nums">
                  {seenOverview ? "$412k" : <CountUp end={412} prefix="$" suffix="k" durationMs={1200} />}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">After depreciation</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl border border-[var(--border-subtle)]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">Services done</span>
                  <span className="text-[11px] text-[var(--text-muted)]">7 weeks</span>
                </div>
                <div className="flex items-end gap-2 h-16 sm:h-24 border-b border-[var(--border-subtle)]">
                  {[48, 62, 55, 78, 70, 88, 94].map((val, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                      <div
                        className={`w-full rounded-t-md ${seenOverview ? "" : "animate-bar"} ${
                          idx === 6
                            ? "bg-[linear-gradient(180deg,#2dd4c8,#11ada5)]"
                            : "bg-[linear-gradient(180deg,rgba(29,78,216,0.55),rgba(29,78,216,0.2))] dark:bg-[linear-gradient(180deg,rgba(96,165,250,0.6),rgba(96,165,250,0.18))]"
                        }`}
                        style={{ height: `${val}%`, animationDelay: `${300 + idx * 90}ms` }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">Due soon</span>
                  <Wrench className="w-3.5 h-3.5 text-[var(--accent-deep)]" />
                </div>
                {[
                  { name: "Printer service", meta: "Monthly", due: "In 2 days" },
                  { name: "HVAC filters", meta: "Every 3 months", due: "In 5 days" },
                  { name: "UPS battery test", meta: "Every 6 months", due: "In 9 days" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <span className="font-medium text-[var(--text-primary)]">{item.name}</span>
                      <span className="text-[var(--text-muted)] ml-1.5">· {item.meta}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#fbf1dc] text-[#a86a06] font-semibold text-[11px] whitespace-nowrap">
                      {item.due}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === "assets" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[var(--text-primary)]">Asset register</span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-deep)]">
                <QrCode className="w-3.5 h-3.5" /> QR labels active
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="pb-2 font-medium">Tag</th>
                    <th className="pb-2 font-medium">Name</th>
                    <th className="pb-2 font-medium">Category</th>
                    <th className="pb-2 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {[
                    { tag: "LAP-0412", name: "ThinkPad T14", cat: "Laptop", status: "Allocated", tone: "bg-[var(--accent-soft)] text-[var(--accent-deep)]" },
                    { tag: "MON-0118", name: "Dell U2723QE", cat: "Monitor", status: "Available", tone: "bg-[var(--bg-muted)] text-[var(--text-secondary)]" },
                    { tag: "PRN-0004", name: "HP LaserJet", cat: "Printer", status: "In service", tone: "bg-[#fbf1dc] text-[#a86a06]" },
                    { tag: "CHR-112", name: "Task chair", cat: "Furniture", status: "Available", tone: "bg-[var(--bg-muted)] text-[var(--text-secondary)]" },
                  ].map((row) => (
                    <tr key={row.tag}>
                      <td className="py-2.5 font-mono font-semibold text-[var(--text-primary)]">{row.tag}</td>
                      <td className="py-2.5 text-[var(--text-primary)]">{row.name}</td>
                      <td className="py-2.5 text-[var(--text-muted)]">{row.cat}</td>
                      <td className="py-2.5 text-right">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${row.tone}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "maintenance" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
                <div className="text-[11px] text-[var(--text-muted)]">Scheduled</div>
                <div className="font-display text-xl font-extrabold text-[var(--text-primary)]">12</div>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
                <div className="text-[11px] text-[var(--text-muted)]">Completed</div>
                <div className="font-display text-xl font-extrabold text-[var(--accent-deep)]">28</div>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
                <div className="text-[11px] text-[var(--text-muted)]">On-time</div>
                <div className="font-display text-xl font-extrabold text-[var(--text-primary)]">94%</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] space-y-2.5">
              <div className="text-xs font-semibold text-[var(--text-primary)]">Repair queue</div>
              {[
                { title: "Cracked Screen", priority: "High", state: "Awaiting approval", tone: "bg-[#fbe9e1] text-[#c2410c] dark:bg-[#f97316]/15 dark:text-[#fb923c]" },
                { title: "Fan Noise", priority: "Medium", state: "In progress", tone: "bg-[#fbf1dc] text-[#a86a06]" },
                { title: "Loose Hinge", priority: "Low", state: "Completed", tone: "bg-[var(--accent-soft)] text-[var(--accent-deep)]" },
              ].map((r) => (
                <div key={r.title} className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-medium text-[var(--text-primary)]">{r.title}</span>
                    <span className="text-[var(--text-muted)] ml-2">({r.priority})</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${r.tone}`}>
                    {r.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "requests" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                <ClipboardList className="w-4 h-4 text-[var(--accent-deep)]" /> Requests & Allocations
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#fbf1dc] text-[#a86a06] text-[11px] font-semibold">
                1 pending
              </span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-xl px-3.5">
              {[
                { item: "MacBook Pro 16", holder: "Priya S. · Finance", state: "Pending", tone: "bg-[#fbf1dc] text-[#a86a06]" },
                { item: "Second monitor", holder: "Omar K. · 3 assets", state: "Approved", tone: "bg-[var(--accent-soft)] text-[var(--accent-deep)]" },
                { item: "Keyboard and mouse", holder: "Lena M. · Operations", state: "Fulfilled", tone: "bg-[var(--bg-muted)] text-[var(--text-secondary)]" },
              ].map((req) => (
                <div key={req.item} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">{req.item}</div>
                    <div className="text-[var(--text-muted)]">{req.holder}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${req.tone}`}>
                    {req.state}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--accent-deep)] font-medium pt-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Asset verified · 412 of 604 verified in current audit cycle</span>
            </div>
          </div>
        )}
      </div>
      </div>
      </div>
    </div>
  );
}
