import React from "react";

export type IllustrationName =
  | "office" | "warehouse" | "plant" | "clinic" | "classroom" | "it"
  | "scan" | "lifecycle" | "maintenance" | "analytics" | "audit" | "network";

type Tone = "ok" | "due" | "idle";

interface Panel {
  /* Read by screen readers in place of the sample rows. */
  label: string;
  title: string;
  /* [primary, secondary, status, tone] */
  rows: [string, string, string, Tone][];
}

/* Every panel shows sample data and says so in its header. */
const PANELS: Record<IllustrationName, Panel> = {
  office: {
    label: "an example register of office equipment",
    title: "Office Equipment",
    rows: [
      ["LT-0142 · Laptop", "Finance", "Assigned", "ok"],
      ["MN-0310 · Monitor", "Floor 2", "Available", "idle"],
      ["PR-0031 · Printer", "Floor 2", "Service due", "due"],
      ["CH-0088 · Chair", "Meeting room", "In use", "ok"],
    ],
  },
  warehouse: {
    label: "an example of consumable stock levels",
    title: "Consumable Stock",
    rows: [
      ["Toner cartridges", "Reorder level 10", "6 left", "due"],
      ["Label rolls", "Reorder level 5", "18 left", "ok"],
      ["Safety gloves", "Reorder level 20", "45 left", "ok"],
      ["Air filters", "Reorder level 4", "4 left", "due"],
    ],
  },
  plant: {
    label: "an example service history for production equipment",
    title: "Equipment Service Record",
    rows: [
      ["Compressor", "Filter replacement", "Completed", "ok"],
      ["Conveyor", "Belt inspection", "Due Friday", "due"],
      ["Forklift", "Safety inspection", "Completed", "ok"],
      ["Press", "Lubrication", "Scheduled", "idle"],
    ],
  },
  clinic: {
    label: "an example calibration schedule for medical devices",
    title: "Calibration Schedule",
    rows: [
      ["Infusion pump 04", "Ward B", "Due in 5 days", "due"],
      ["Patient monitor 02", "Ward A", "Up to date", "ok"],
      ["Centrifuge 01", "Lab", "Up to date", "ok"],
      ["Defibrillator 03", "Emergency", "Scheduled", "idle"],
    ],
  },
  classroom: {
    label: "an example list of equipment allocated across a campus",
    title: "Campus Allocations",
    rows: [
      ["Tablet set A", "Science department", "Assigned", "ok"],
      ["Projector 12", "Room 204", "In use", "ok"],
      ["Microscopes", "Biology lab", "Check due", "due"],
      ["Camera kit", "Library", "Available", "idle"],
    ],
  },
  it: {
    label: "an example register of IT hardware",
    title: "IT Hardware",
    rows: [
      ["LT-0207 · Laptop", "New starter", "Allocated", "ok"],
      ["LT-0198 · Laptop", "IT store", "Available", "idle"],
      ["SV-0004 · Server", "Rack 1", "In service", "ok"],
      ["LT-0111 · Laptop", "Sales", "Warranty ending", "due"],
    ],
  },
  scan: {
    label: "an example asset record opened from a QR label",
    title: "Asset Record · LT-0142",
    rows: [
      ["Assigned to", "Finance", "Assigned", "ok"],
      ["Location", "Head office, floor 2", "Recorded", "idle"],
      ["Next service", "Battery check", "In 5 days", "due"],
      ["Last verified", "Field audit", "Verified", "ok"],
    ],
  },
  lifecycle: {
    label: "the stages of the asset lifecycle, from register to write off",
    title: "Asset Lifecycle",
    rows: [
      ["1 · Register and label", "Tag, serial, category", "Done", "ok"],
      ["2 · Allocate", "Person or department", "Done", "ok"],
      ["3 · Maintain and audit", "Schedules and checks", "Current", "due"],
      ["4 · Write off", "Reason kept on record", "Later", "idle"],
    ],
  },
  maintenance: {
    label: "an example preventive maintenance schedule",
    title: "Maintenance Schedule",
    rows: [
      ["Printer service", "Monthly", "In 2 days", "due"],
      ["HVAC filters", "Every 3 months", "In 5 days", "due"],
      ["UPS battery test", "Every 6 months", "Scheduled", "idle"],
      ["Generator check", "Monthly", "Completed", "ok"],
    ],
  },
  analytics: {
    label: "an example summary of reports",
    title: "Reporting",
    rows: [
      ["Depreciation", "Book values", "Ready", "ok"],
      ["Maintenance history", "Cost per asset", "Ready", "ok"],
      ["Allocations", "By department", "Export CSV", "idle"],
      ["Monthly summary", "PDF by email", "Scheduled", "idle"],
    ],
  },
  audit: {
    label: "an example audit cycle with one item flagged for follow-up",
    title: "Audit Cycle",
    rows: [
      ["LT-0142 · Laptop", "Scanned on site", "Verified", "ok"],
      ["PR-0031 · Printer", "Scanned on site", "Verified", "ok"],
      ["PJ-0012 · Projector", "Not found in room", "Follow up", "due"],
      ["MN-0310 · Monitor", "Awaiting scan", "Remaining", "idle"],
    ],
  },
  network: {
    label: "the ways information moves in and out of the asset register",
    title: "Data In And Out",
    rows: [
      ["Excel and CSV", "Import and export", "In · Out", "ok"],
      ["QR labels", "Print and scan", "In", "idle"],
      ["Email", "Reports and alerts", "Out", "idle"],
      ["REST API", "With API keys", "In · Out", "ok"],
    ],
  },
};

const TONES: Record<Tone, string> = {
  ok: "bg-[var(--accent-soft)] text-[var(--accent-deep)]",
  due: "bg-[var(--warning-soft)] text-[var(--warning-text)]",
  idle: "bg-[var(--bg-muted)] text-[var(--text-secondary)]",
};

/* A layered, softly angled product panel built from the site's design tokens. */
export function Illustration({ name, compact = false }: { name: IllustrationName; compact?: boolean }) {
  const panel = PANELS[name];
  return (
    <div role="img" aria-label={`Illustration: ${panel.label}`} className={`panel-3d relative text-left ${compact ? "" : "pb-3.5 pr-3.5"}`}>
      {!compact && <span aria-hidden="true" className="panel-plate absolute inset-0 bottom-3.5 right-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]" />}
      <div className="panel-face relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--shadow-elevated)]">
        <span className="absolute inset-x-0 top-0 h-0.5 bg-[image:var(--grad-brand)]" />
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <p className="min-w-0 text-[13px] font-bold leading-snug text-[var(--text-primary)]">{panel.title}</p>
          <p className="shrink-0 text-[11px] font-medium text-[var(--text-muted)]">Example data</p>
        </div>
        <ul className="divide-y divide-[var(--border-subtle)]">
          {panel.rows.slice(0, compact ? 2 : 4).map(([primary, secondary, status, tone]) => (
            <li key={primary} className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold text-[var(--text-primary)]">{primary}</span>
                <span className="block truncate text-[12px] text-[var(--text-muted)]">{secondary}</span>
              </span>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${TONES[tone]}`}>{status}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Chooses the picture for a content page; null means the page stays text-only. */
export function illustrationFor(slug: string): IllustrationName | null {
  if (/^\/(privacy-policy|terms-of-service|cookie-and-storage-policy|contact|login|signup|register|forgot-password|pricing|sitemap)/.test(slug)) return null;
  const rules: [RegExp, IllustrationName][] = [
    [/qr|scan|label|android|get-the-app/, "scan"],
    [/health|clinic|hospital|medical|lab/, "clinic"],
    [/educat|school|campus|universit|librar/, "classroom"],
    [/manufactur|plant|machin|construct|engineer/, "plant"],
    [/warehouse|logistic|consumable|stock|inventory|retail|procure/, "warehouse"],
    [/audit|checklist|discrepan|compliance|security|role/, "audit"],
    [/maint|repair|service|vendor|warranty|technician/, "maintenance"],
    [/analytic|report|dashboard|depreciat|valuation|financ|cost|utiliz|gst/, "analytics"],
    [/integration|api|smtp|email|hr-|sync|excel|csv|export|import/, "network"],
    [/it-|laptop|software/, "it"],
    [/lifecycle|status|write-off|disposal|dead|guide|workflow|quickstart/, "lifecycle"],
  ];
  return rules.find(([re]) => re.test(slug))?.[1] ?? "office";
}
