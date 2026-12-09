"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { makeCtx } from "@/components/hero-mockups/kit";
import { AssetRegister, AuditChecklist, DepreciationChart, Handover, MaintCalendar, QrSheet, RepairKanban, Dashboard } from "@/components/hero-mockups/t-assets";
import { ApiConsole, MobileApp, ReportBuilder } from "@/components/hero-mockups/t-ops";

/* Illustrative screens, drawn from the site's own sample-mockup kit. They are vector, carry no real customer data
   and every one is shown with the "Sample Data" tag from the kit's window frame. */

export type MockKind = "register" | "qr" | "allocations" | "maintenance" | "repairs" | "audits" | "depreciation" | "reports" | "android" | "api" | "dashboard";

const LABELS: Record<MockKind, { title: string; labels: string[]; steps: string[] }> = {
  register: { title: "Asset Register", labels: ["Asset Tags", "Serial Numbers", "Categories", "Live Status", "Locations", "Custom Fields", "Purchase Cost", "Warranty"], steps: ["Import", "Tag", "Track"] },
  qr: { title: "QR Labels", labels: ["Single Label", "Batch Sheet", "Printable Labels", "Scan To View", "Report A Problem", "Asset Tag", "Location", "Status"], steps: ["Generate", "Print", "Scan"] },
  allocations: { title: "Allocations", labels: ["Handover Record", "Return Check-In", "Custody", "Employee", "Department", "Due Back", "Condition", "Signed Off"], steps: ["Request", "Approve", "Allocate"] },
  maintenance: { title: "Preventive Maintenance", labels: ["Recurring Schedule", "Overdue Alerts", "Service Due", "Reminders", "Assigned To", "Last Service", "Next Service", "History"], steps: ["Schedule", "Remind", "Complete"] },
  repairs: { title: "Repairs", labels: ["Priority Queue", "Estimates", "Vendors", "Approvals", "In Repair", "Awaiting Parts", "Resolved", "Billing"], steps: ["Report", "Estimate", "Repair"] },
  audits: { title: "Field Audits", labels: ["Audit Cycle", "Verified", "Missing", "Discrepancies", "Scan Check", "Site", "Auditor", "Sign-Off"], steps: ["Plan", "Scan", "Resolve"] },
  depreciation: { title: "Depreciation", labels: ["Book Value", "Useful Life", "Purchase Cost", "Accumulated", "Per Asset", "By Category", "GST Credit", "Export"], steps: ["Set Defaults", "Calculate", "Export"] },
  reports: { title: "Scheduled Reports", labels: ["PDF Report", "Excel Report", "Daily", "Weekly", "Monthly", "To, CC And BCC", "Filters", "Delivery"], steps: ["Choose", "Schedule", "Deliver"] },
  android: { title: "Android Field App", labels: ["Fast Scanning", "Photo Capture", "Asset Lookup", "Audit Mode", "Offline Notes", "Handover", "Status Update", "Sync"], steps: ["Scan", "Photo", "Save"] },
  api: { title: "REST API", labels: ["API Keys", "Assets", "Allocations", "Webhooks", "Requests", "Scopes", "Rotate Key", "Logs"], steps: ["Create Key", "Call API", "Review Logs"] },
  dashboard: { title: "Operations Dashboard", labels: ["Total Assets", "Allocated", "In Repair", "Service Due", "Portfolio Value", "Audits", "Low Stock", "Activity"], steps: ["Track", "Act", "Report"] },
};

const T = { register: AssetRegister, qr: QrSheet, allocations: Handover, maintenance: MaintCalendar, repairs: RepairKanban, audits: AuditChecklist, depreciation: DepreciationChart, reports: ReportBuilder, android: MobileApp, api: ApiConsole, dashboard: Dashboard } as const;

export function Mock({ kind }: { kind: MockKind }) {
  const m = LABELS[kind];
  const c = makeCtx(`landing-${kind}`, m.title, m.labels, m.steps);
  const C = T[kind];
  return <div className="mt-mock"><C c={c} /></div>;
}

/** Click or Enter opens the screen larger. Esc, a click outside or the close button closes it. Focus returns to the trigger. */
export function Zoom({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.documentElement.style.overflow = prev; };
  }, [open]);
  return (
    <>
      <div role="button" tabIndex={0} className="mt-zoom" aria-label={`Enlarge: ${label}`} onClick={() => setOpen(true)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(true); } }}>
        {children}
        <span className="mt-zoom-hint" aria-hidden="true">Click to enlarge</span>
      </div>
      {open && createPortal(
        <div className="mt-lightbox" role="dialog" aria-modal="true" aria-label={label} onClick={() => setOpen(false)}>
          <button type="button" className="mt-lightbox-x" aria-label="Close" autoFocus>×</button>
          <div className="mt-lightbox-body" onClick={(e) => e.stopPropagation()}>{children}</div>
        </div>,
        document.body,
      )}
    </>
  );
}
