import React from "react";
import type { IllustrationName } from "./illustrations";

/* A premium product mockup used where stock photos used to sit. It is drawn with
   plain markup, uses sample figures only, and always keeps its dark, gold-trimmed look. */

type Tone = "ok" | "warn" | "info";

interface Mock {
  title: string;
  label: string;
  kpi: string;
  bars: number[];
  rows: [string, string, Tone][];
  chip: string;
  summary: string;
}

const MOCKS = {
  audit: {
    title: "Field Audit", label: "Assets Verified", kpi: "96%", bars: [40, 55, 48, 66, 72, 80, 92],
    rows: [["Aisle 4 Shelving", "Verified", "ok"], ["Forklift 12", "Verified", "ok"], ["Pallet Jack 3", "Missing", "warn"], ["Charging Rack", "Verified", "ok"]],
    chip: "Audit Cycle Closed", summary: "A field audit with verified and missing assets",
  },
  scan: {
    title: "Label Scan", label: "Scans Today", kpi: "1,284", bars: [30, 44, 38, 60, 52, 78, 88],
    rows: [["Laptop Dell 5420", "Matched", "ok"], ["Bin C 17", "Matched", "ok"], ["Projector P2", "Moved", "info"], ["Router R8", "Matched", "ok"]],
    chip: "QR Matched In 1s", summary: "A label scan matching assets to their records",
  },
  warehouse: {
    title: "Asset Register", label: "Registered Assets", kpi: "8,420", bars: [35, 42, 50, 58, 64, 76, 90],
    rows: [["Racking Unit 21", "In Use", "ok"], ["Scanner SC 9", "Assigned", "info"], ["Pallet Wrapper", "In Use", "ok"], ["Dock Scale", "Due Service", "warn"]],
    chip: "Register Synced", summary: "An asset register listing warehouse equipment",
  },
  maintenance: {
    title: "Maintenance Plan", label: "On Time Rate", kpi: "94%", bars: [60, 58, 70, 66, 80, 84, 94],
    rows: [["Panel Inspection", "Done", "ok"], ["Breaker Test", "Due Friday", "warn"], ["Cable Check", "Scheduled", "info"], ["Meter Reading", "Done", "ok"]],
    chip: "Next Visit Booked", summary: "A maintenance schedule with due and completed tasks",
  },
  plant: {
    title: "Plant Overview", label: "Line Uptime", kpi: "98.2%", bars: [70, 74, 72, 80, 86, 90, 96],
    rows: [["Line A Conveyor", "Running", "ok"], ["Press 4", "Service Due", "warn"], ["Packer 2", "Running", "ok"], ["Chiller 1", "Running", "ok"]],
    chip: "No Open Faults", summary: "A plant overview showing line uptime and equipment status",
  },
  it: {
    title: "IT Equipment", label: "Devices Tracked", kpi: "2,076", bars: [32, 45, 52, 60, 70, 82, 91],
    rows: [["Server Rack 2", "Healthy", "ok"], ["Switch SW 14", "Repair", "warn"], ["Laptop Pool", "Assigned", "info"], ["UPS Unit 3", "Healthy", "ok"]],
    chip: "Warranty Alerts On", summary: "An IT equipment list with health and warranty status",
  },
  clinic: {
    title: "Clinical Equipment", label: "Ready For Use", kpi: "99%", bars: [80, 84, 82, 90, 92, 95, 99],
    rows: [["Infusion Pump 6", "Ready", "ok"], ["Monitor M 12", "Calibrate", "warn"], ["Bed Frame 31", "Ready", "ok"], ["Suction Unit", "Ready", "ok"]],
    chip: "Service Log Updated", summary: "A clinical equipment list with service status",
  },
  classroom: {
    title: "Lab Devices", label: "Devices In Class", kpi: "412", bars: [40, 48, 55, 62, 68, 80, 86],
    rows: [["Lab 2 Desktops", "Checked", "ok"], ["Tablet Cart", "Out", "info"], ["Projector 5", "Repair", "warn"], ["Printer P1", "Checked", "ok"]],
    chip: "Term Check Complete", summary: "A device list for classrooms and labs",
  },
  office: {
    title: "Office Assets", label: "Assigned To Staff", kpi: "640", bars: [38, 46, 54, 60, 72, 78, 88],
    rows: [["Laptop Pro 14", "Assigned", "info"], ["Monitor 27 Inch", "In Use", "ok"], ["Desk Phone", "Returned", "ok"], ["Docking Station", "Due Return", "warn"]],
    chip: "Handover Signed", summary: "An office asset list with assignments",
  },
  finance: {
    title: "Asset Value", label: "Book Value", kpi: "$1.8M", bars: [90, 84, 78, 72, 66, 61, 55],
    rows: [["Depreciation Run", "Posted", "ok"], ["Disposal Review", "Pending", "warn"], ["Warranty Cover", "Active", "info"], ["Quarterly Report", "Sent", "ok"]],
    chip: "Report Sent", summary: "An asset value report with depreciation figures",
  },
} satisfies Record<string, Omit<Mock, "rows"> & { rows: [string, string, Tone][] }>;

export type PhotoName = keyof typeof MOCKS;

export const PHOTO_FOR: Record<IllustrationName, PhotoName> = {
  office: "office", warehouse: "warehouse", plant: "plant", clinic: "clinic", classroom: "classroom", it: "it",
  scan: "scan", lifecycle: "warehouse", maintenance: "maintenance", analytics: "finance", audit: "audit", network: "office",
};

const TONE: Record<Tone, string> = {
  ok: "bg-emerald-400/15 text-emerald-300 ring-emerald-300/25",
  warn: "bg-amber-400/15 text-amber-300 ring-amber-300/30",
  info: "bg-sky-400/15 text-sky-300 ring-sky-300/25",
};

interface Props {
  name: PhotoName;
  /* Sets the frame's shape and size, e.g. "aspect-[4/3]". */
  className?: string;
  sizes?: string;
  caption?: string;
  priority?: boolean;
}

export function Photo({ name, className = "aspect-[4/3]" }: Props) {
  const m: Mock = MOCKS[name];
  const max = Math.max(...m.bars);
  return (
    <figure
      role="img"
      aria-label={`Sample mockup: ${m.summary}`}
      className={`@container relative overflow-hidden rounded-3xl bg-[#080f22] text-white shadow-[var(--shadow-elevated)] ring-1 ring-[#d9b76a]/30 ${className}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-[#d9b76a]/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e9cf93] to-transparent" />

      <div aria-hidden="true" className="relative flex h-full flex-col gap-3 p-4 @md:p-5">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5">
            <i className="h-2 w-2 rounded-full bg-white/25" />
            <i className="h-2 w-2 rounded-full bg-white/25" />
            <i className="h-2 w-2 rounded-full bg-white/25" />
          </span>
          <span className="ml-1 text-xs font-semibold tracking-wide text-white/80">{m.title}</span>
          <span className="ml-auto rounded-full bg-[#d9b76a]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#e9cf93] ring-1 ring-[#d9b76a]/35">
            Sample Data
          </span>
        </div>

        <div className="grid min-h-0 flex-1 gap-3 @xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="flex min-h-0 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-white/55">{m.label}</p>
              <p className="mt-1 bg-gradient-to-r from-[#f4e2b4] via-[#d9b76a] to-[#b98f3e] bg-clip-text text-4xl font-bold leading-none text-transparent @md:text-5xl">
                {m.kpi}
              </p>
            </div>
            <div className="mt-3 flex h-12 items-end gap-1.5 @md:h-16">
              {m.bars.map((b, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-teal-500/30 to-teal-300/90"
                  style={{ height: `${(b / max) * 100}%`, opacity: 0.55 + (i / m.bars.length) * 0.45 }}
                />
              ))}
            </div>
          </div>

          <ul className="flex min-h-0 flex-col gap-2 overflow-hidden">
            {m.rows.map(([label, status, tone]) => (
              <li key={label} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
                <span className="truncate text-xs font-medium text-white/85">{label}</span>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${TONE[tone]}`}>{status}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden w-fit items-center gap-2 rounded-full border border-[#d9b76a]/40 bg-[#0b1630]/85 px-3 py-1.5 text-[11px] font-semibold text-[#f1dba5] shadow-lg backdrop-blur @md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {m.chip}
        </div>
      </div>

    </figure>
  );
}
