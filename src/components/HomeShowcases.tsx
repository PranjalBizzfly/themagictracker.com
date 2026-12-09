import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./MotionPrimitives";
import { ShowcaseTabs } from "./ShowcaseTabs";
import { Illustration, type IllustrationName } from "./illustrations";
import { AnalyticsBoard } from "./AnalyticsBoard";
import { Photo, PHOTO_FOR } from "./Photo";

interface Story {
  id: string;
  label: string;
  art: IllustrationName;
  title: string;
  blocks: [string, string][];
  points: string[];
  href: string;
  link: string;
}

const OPERATIONS: Story[] = [
  {
    id: "maintain",
    label: "Maintenance",
    art: "maintenance",
    title: "Service Work On A Date, Not After A Breakdown",
    blocks: [
      ["The problem", "Service intervals sit in one person's calendar or a supplier's diary. When that person is away, nobody notices until something stops."],
      ["What helps", "A recurring schedule on the asset itself, a named technician and a reminder before the date. The visit's cost and notes then stay with the item."],
    ],
    points: ["Recurring intervals", "Overdue work is visible", "Cost history per asset"],
    href: "/platform/preventive-maintenance",
    link: "Explore preventive maintenance",
  },
  {
    id: "audit",
    label: "Audits",
    art: "audit",
    title: "Prove That What Is On The List Is Still In The Building",
    blocks: [
      ["The problem", "A register drifts as items move. An annual count on paper takes weeks and produces a pile of unexplained differences."],
      ["What helps", "Run the count as an audit cycle: scan each label where you find it, watch progress and investigate only the exceptions. Audits are on paid plans."],
    ],
    points: ["Verify by QR scan", "Verified versus remaining", "Discrepancies to follow up"],
    href: "/platform/field-audits-and-audit-cycles",
    link: "Explore field audits",
  },
  {
    id: "report",
    label: "Reporting",
    art: "analytics",
    title: "Answers For Finance Without Rebuilding A Spreadsheet",
    blocks: [
      ["The problem", "Each month someone gathers values, service dates and allocations from several files and reconciles them by hand."],
      ["What helps", "Report from the records people already keep up to date, export to CSV or Excel, or schedule PDF and Excel reports by email on paid plans."],
    ],
    points: ["Depreciated book values", "Scheduled email delivery", "CSV and Excel exports"],
    href: "/analytics/scheduled-pdf-and-excel-reports",
    link: "Explore reporting",
  },
  {
    id: "life",
    label: "Lifecycle",
    art: "lifecycle",
    title: "From The Day It Arrives To The Day It Leaves",
    blocks: [
      ["The problem", "Purchases are recorded carefully, endings are not. Retired and lost items linger on lists and distort what you think you own."],
      ["What helps", "Give every asset a status, record hand-overs along the way and write items off with a reason, so history is kept rather than deleted."],
    ],
    points: ["Clear status for each item", "Custody history", "Write-off and reinstatement"],
    href: "/features/asset-status-lifecycle",
    link: "Explore the status lifecycle",
  },
];

const INDUSTRIES: Story[] = [
  {
    id: "it",
    label: "IT Departments",
    art: "it",
    title: "Laptops, Monitors And Peripherals Across Every Employee And Office",
    blocks: [
      ["The problem", "Kit is issued in a hurry and rarely recorded on the way back. Spares are bought while others sit in a drawer."],
      ["Example", "Before ordering for a new starter, IT filters the register for available laptops, allocates one and records its condition."],
    ],
    points: ["Hardware lifecycle", "Warranty tracking", "On- and offboarding"],
    href: "/industries-we-serve/it-departments",
    link: "Asset tracking for IT",
  },
  {
    id: "facilities",
    label: "Facilities",
    art: "office",
    title: "Furniture, HVAC, Electrical And Shared Workspace Equipment",
    blocks: [
      ["The problem", "Shared equipment has no obvious owner, so faults go unreported and contractors cannot be told which unit to look at."],
      ["Example", "Someone scans the label on a faulty air conditioning unit and reports it. Facilities already knows the floor and room."],
    ],
    points: ["Vendor coordination", "Multiple locations", "Preventive schedules"],
    href: "/industries-we-serve/facilities-management",
    link: "Asset tracking for facilities",
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    art: "plant",
    title: "Machinery, Tools And Production Equipment With A Full Service Record",
    blocks: [
      ["The problem", "A machine's history lives in a logbook beside it, and nobody notices a spare part is running out until it is needed."],
      ["Example", "A technician reviews past repairs before a compressor service, then records the filters used against stock."],
    ],
    points: ["Service history", "Spare-parts stock", "Audit-ready logs"],
    href: "/industries-we-serve/manufacturing-operations",
    link: "Asset tracking for manufacturing",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    art: "clinic",
    title: "Medical Devices, Calibration Schedules And Inventory With A Complete Trail",
    blocks: [
      ["The problem", "Devices move between rooms, so staff lose time finding the one that is due for calibration."],
      ["Example", "A recurring calibration task is set per pump. The serial number and location show which one to collect."],
    ],
    points: ["Calibration schedules", "Serial tracing", "Change history"],
    href: "/industries-we-serve/healthcare-organizations",
    link: "Asset tracking for healthcare",
  },
  {
    id: "education",
    label: "Education",
    art: "classroom",
    title: "Classroom, Lab And Library Equipment Across Campuses",
    blocks: [
      ["The problem", "Equipment disperses at the start of term and the year-end count begins from guesswork."],
      ["Example", "Before the break, each department checks loaned tablets back in and scans lab equipment room by room."],
    ],
    points: ["Multi-campus", "Staff allocations", "Bulk QR labels"],
    href: "/industries-we-serve/education-and-campuses",
    link: "Asset tracking for education",
  },
  {
    id: "finance",
    label: "Finance & Audit",
    art: "analytics",
    title: "Valuations, Depreciation And A Record Of Every Transaction",
    blocks: [
      ["The problem", "The fixed asset list says one thing and the floor says another, and the gap appears at audit time."],
      ["Example", "An auditor picks ten tags. Each record shows cost, location, holder and when it was last verified."],
    ],
    points: ["Depreciation", "Cost reporting", "CSV & Excel exports"],
    href: "/industries-we-serve/finance-and-audit-teams",
    link: "Asset tracking for finance",
  },
];

/* A scene from the work, with the matching record view laid over its corner. */
function Composition({ art, flip = false }: { art: IllustrationName; flip?: boolean }) {
  return (
    <div className="@container relative min-w-0">
      <Photo name={PHOTO_FOR[art]} className="aspect-[4/3] w-full lg:aspect-[5/4] lg:max-h-[27rem]" />
      <div className={`relative z-10 mx-auto -mt-12 w-[88%] max-w-[19rem] @md:absolute @md:bottom-4 @md:mt-0 @md:w-[16rem] ${flip ? "@md:left-4" : "@md:right-4"}`}>
        <Illustration name={art} compact />
      </div>
    </div>
  );
}

function Panel({ story }: { story: Story }) {
  return (
    <div className="grid grid-cols-1 items-center gap-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)] sm:p-7 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 xl:gap-12">
      <Composition art={story.art} />
      <div className="space-y-4">
        <h3 className="font-display card-h3 text-[var(--text-primary)]">{story.title}</h3>
        {story.blocks.map(([label, text]) => (
          <div key={label}>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-deep)]">{label}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-[var(--text-secondary)]">{text}</p>
          </div>
        ))}
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
          {story.points.map((pt) => (
            <li key={pt} className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
              <Check aria-hidden="true" className="size-3.5 shrink-0 text-[var(--accent-deep)]" />
              {pt}
            </li>
          ))}
        </ul>
        <Link href={story.href} className="link-underline inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[var(--accent-deep)]">
          {story.link} <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}

/* Large alternating rows that stack over one another while scrolling. */
export function OperationsShowcase() {
  return (
    <section id="operations" className="section-y">
      <div className="container-x">
        <Reveal variant="group" className="mb-8 max-w-[760px] space-y-3">
          <span className="eyebrow-pill">
            <span className="eyebrow-dot" />
            Day-To-Day Control
          </span>
          <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
            Keep Equipment <span className="text-gradient">Working</span> And Accounted For
          </h2>
          <p className="section-lead text-[var(--text-secondary)]">
            Four jobs that go wrong quietly when asset information is scattered.
          </p>
        </Reveal>

        <ol className="space-y-5 lg:space-y-8">
          {OPERATIONS.map((story, i) => (
            <li key={story.id} className="story-card" style={{ "--i": i } as React.CSSProperties}>
              <article className="grid grid-cols-1 items-center gap-6 rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-elevated)] sm:p-8 md:grid-cols-2 lg:min-h-[30rem] lg:gap-14 lg:p-10">
                <div className={`space-y-4 ${i % 2 ? "md:order-2" : ""}`}>
                  <p className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-deep)]">{story.label}</span>
                  </p>
                  <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] sm:text-[2.1rem]">
                    {story.title}
                  </h3>
                  {story.blocks.map(([label, text]) => (
                    <p key={label} className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">{label}. </strong>
                      {text}
                    </p>
                  ))}
                  <ul className="flex flex-wrap gap-2">
                    {story.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-sm font-semibold text-[var(--text-primary)]">
                        <Check aria-hidden="true" className="size-3.5 shrink-0 text-[var(--accent-deep)]" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <Link href={story.href} className="btn-secondary group w-fit">
                    {story.link} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </Link>
                </div>
                <div className={i % 2 ? "md:order-1 min-w-0" : "min-w-0"}>
                  {story.id === "report" ? (
                    <AnalyticsBoard />
                  ) : (
                    <Composition art={story.art} flip={i % 2 === 1} />
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function IndustryShowcase() {
  return (
    <section id="solutions" className="section-y surface-tint">
      <div className="container-x">
        <Reveal variant="group" className="mx-auto mb-8 max-w-[900px] space-y-3 text-center">
          <span className="eyebrow-pill">
            <span className="eyebrow-dot" />
            Solutions
          </span>
          <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
            Built For Every Team That Manages <span className="text-gradient">Physical Equipment</span>
          </h2>
          <p className="section-lead text-[var(--text-secondary)]">
            Pick your team to see a typical problem and an illustrative example.
          </p>
        </Reveal>
        <ShowcaseTabs rail label="Solutions By Team" tabs={INDUSTRIES.map((s) => ({ id: `solutions-${s.id}`, label: s.label, panel: <Panel story={s} /> }))} />
      </div>
    </section>
  );
}
