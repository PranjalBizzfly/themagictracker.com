"use client";

import React, { useRef, useState } from "react";
import { CheckCircle2, ClipboardList } from "lucide-react";
import { usePrefersReducedMotion } from "@/components/MotionPrimitives";
import { Stage3D } from "@/components/Stage3D";

type StepIndex = 0 | 1 | 2;

interface StoryStep {
  index: StepIndex;
  eyebrow: string;
  title: string;
  text: string;
  points: [string, string][];
}

const STORY_STEPS: StoryStep[] = [
  {
    index: 0,
    eyebrow: "Asset Lifecycle",
    title: "Complete Visibility Into Every Asset",
    text: "From laptops and monitors to furniture and machinery, one register with the detail you need and a status you can trust.",
    points: [
      ["Status tracking.", "Available, allocated, under maintenance, retired, disposed"],
      ["Bulk operations.", "Import and export assets from CSV or Excel"],
      ["Smart search.", "Find anything by tag, name, serial, brand or location"],
      ["Dead assets.", "Keep written-off assets and their depreciated value"],
    ],
  },
  {
    index: 1,
    eyebrow: "Operations",
    title: "Maintenance On Schedule, Repairs Under Control",
    text: "Plan preventive maintenance, run repairs through approval, and see what every asset has cost you to keep running.",
    points: [
      ["Scheduled maintenance.", "Recurring service with technician assignment"],
      ["Repair workflow.", "Priority, estimates, approvals, vendors and costs"],
      ["Overdue alerts.", "Reminders before a service date slips"],
      ["Cost history.", "Maintenance and repair spend per asset"],
    ],
  },
  {
    index: 2,
    eyebrow: "Workflow",
    title: "Request, Approve, Allocate",
    text: "People request what they need, managers approve in one click, and the allocation is recorded the moment the asset changes hands.",
    points: [
      ["Asset requests.", "Submitted with urgency and a reason"],
      ["Approvals.", "Pending, approved, fulfilled or rejected"],
      ["Allocation history.", "Who had what, and when"],
      ["Returns.", "Check assets back in and reassign them"],
    ],
  },
];

function StoryMockPanel({ activeStep }: { activeStep: StepIndex }) {
  if (activeStep === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[var(--text-primary)]">Assets</span>
          <span className="px-3 py-0.5 rounded-full bg-[var(--bg-muted)] text-xs font-semibold text-[var(--text-secondary)]">
            1,284
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                <th className="pb-2.5 font-medium">Tag</th>
                <th className="pb-2.5 font-medium">Name</th>
                <th className="hidden pb-2.5 font-medium sm:table-cell">Category</th>
                <th className="pb-2.5 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {[
                { tag: "LAP-001", name: "ThinkPad T14", cat: "Laptop", status: "Allocated", tone: "bg-[var(--accent-soft)] text-[var(--accent-deep)]" },
                { tag: "MON-018", name: "Dell U2723QE", cat: "Monitor", status: "Available", tone: "bg-[var(--bg-muted)] text-[var(--text-secondary)]" },
                { tag: "PRN-004", name: "HP LaserJet", cat: "Printer", status: "Maintenance", tone: "bg-[#fbf1dc] text-[#a86a06]" },
                { tag: "CHR-112", name: "Task chair", cat: "Furniture", status: "Allocated", tone: "bg-[var(--accent-soft)] text-[var(--accent-deep)]" },
              ].map((r) => (
                <tr key={r.tag}>
                  <td className="py-3.5 pr-2 font-medium whitespace-nowrap text-[var(--text-primary)]">{r.tag}</td>
                  <td className="py-3.5 text-[var(--text-primary)]">
                    {r.name}
                    <span className="block text-xs text-[var(--text-secondary)] sm:hidden">{r.cat}</span>
                  </td>
                  <td className="hidden py-3.5 text-[var(--text-secondary)] sm:table-cell">{r.cat}</td>
                  <td className="py-3.5 text-right">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${r.tone}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeStep === 1) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[var(--text-primary)]">Operations</span>
          <span className="px-3 py-0.5 rounded-full bg-[var(--bg-muted)] text-xs font-semibold text-[var(--text-secondary)]">
            This month
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="p-3 sm:p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
            <div className="text-xs sm:text-[13px] text-[var(--text-muted)]">Scheduled</div>
            <div className="font-display text-3xl font-bold text-[var(--text-primary)] mt-1">
              12
            </div>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
            <div className="text-xs sm:text-[13px] text-[var(--text-muted)]">In progress</div>
            <div className="font-display text-3xl font-bold text-[var(--text-primary)] mt-1">
              3
            </div>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
            <div className="text-xs sm:text-[13px] text-[var(--text-muted)]">Completed</div>
            <div className="font-display text-3xl font-bold text-[var(--accent-deep)] mt-1">
              28
            </div>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)] space-y-2.5">
          <div className="flex items-center justify-between text-sm font-semibold text-[var(--text-primary)]">
            <span>On-time completion</span>
            <span>
              94%
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
            <div className="h-full w-[94%] rounded-full bg-[var(--accent)]" />
          </div>
          <div className="flex items-center justify-between pt-1" aria-hidden="true">
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} className="w-px h-2 bg-[var(--border-strong)]" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <ClipboardList className="w-4 h-4 text-[var(--accent-deep)]" /> Requests
        </span>
        <span className="px-3 py-0.5 rounded-full bg-[#fbf1dc] text-[#a86a06] text-xs font-semibold">
          1 pending
        </span>
      </div>
      <div className="space-y-2.5">
        {[
          { item: "MacBook Pro 16", meta: "Priya S. · Urgent", state: "Pending", tone: "bg-[#fbf1dc] text-[#a86a06]" },
          { item: "Second monitor", meta: "Omar K. · Normal", state: "Approved", tone: "bg-[var(--accent-soft)] text-[var(--accent-deep)]" },
          { item: "Keyboard and mouse", meta: "Lena M. · Standard", state: "Fulfilled", tone: "bg-[var(--bg-muted)] text-[var(--text-secondary)]" },
        ].map((req) => (
          <div
            key={req.item}
            className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-section)]/50 flex items-center justify-between text-sm"
          >
            <div>
              <div className="font-semibold text-[var(--text-primary)]">{req.item}</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">{req.meta}</div>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${req.tone}`}>
              {req.state}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]";

function ExampleTag() {
  return <p className="mt-3 text-right text-[11px] font-semibold text-[var(--text-muted)]">Example data</p>;
}

/**
 * Three views in one card that flips in 3D between them. A segmented switch sits on top; the
 * product preview inside tilts with the pointer.
 */
export function LifecycleStorySection() {
  const [active, setActive] = useState<StepIndex>(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = STORY_STEPS.length - 1;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next as StepIndex);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="surface-tint story-flip-section section-y">
      <div className="container-x">
        <div role="tablist" aria-label="Lifecycle views" className="story-switch mx-auto mb-8 grid max-w-xl grid-cols-3">
          <span
            aria-hidden="true"
            className="story-switch-thumb"
            style={{ transform: `translateX(${active * 100}%)` }}
          />
          {STORY_STEPS.map((step) => (
            <button
              key={step.eyebrow}
              ref={(el) => { tabRefs.current[step.index] = el; }}
              type="button"
              role="tab"
              id={`story-tab-${step.index}`}
              aria-controls={`story-step-${step.index}`}
              aria-selected={active === step.index}
              tabIndex={active === step.index ? 0 : -1}
              onClick={() => setActive(step.index)}
              onKeyDown={(e) => onKey(e, step.index)}
              className={`${focusRing} story-switch-btn ${active === step.index ? "story-switch-btn-on" : ""}`}
            >
              {step.eyebrow}
            </button>
          ))}
        </div>

        <div className="story-flip">
          {STORY_STEPS.map((step) => {
            const o = step.index - active;
            return (
              <article
                key={step.eyebrow}
                id={`story-step-${step.index}`}
                role="tabpanel"
                aria-labelledby={`story-tab-${step.index}`}
                aria-hidden={o !== 0}
                inert={o !== 0}
                className="story-flip-card"
                data-pos={o === 0 ? "front" : o < 0 ? "left" : "right"}
              >
                <div className="story-flip-face">
                  <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#7ee8e0]">{step.eyebrow}</p>
                      <h3 className="font-display mt-2 text-balance text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl xl:text-4xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-white/80 xl:text-lg">{step.text}</p>
                      <ul className="mt-6 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                        {step.points.map(([label, detail]) => (
                          <li key={label} className="story-point flex items-start gap-2.5 text-sm leading-relaxed text-white/75">
                            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#7ee8e0]" />
                            <span>
                              <strong className="block font-semibold text-white">{label}</strong>
                              {detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Stage3D max={7}>
                      <div className="story-mock rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-6" data-flat="">
                        <StoryMockPanel activeStep={step.index} />
                        <ExampleTag />
                      </div>
                    </Stage3D>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
