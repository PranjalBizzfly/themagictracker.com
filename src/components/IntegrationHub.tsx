import React from "react";
import Link from "next/link";
import { Reveal } from "./MotionPrimitives";
import { Boxes, Code2, FileSpreadsheet, FileText, Mail, MapPin, QrCode, ScanLine, Smartphone } from "lucide-react";

type Item = { icon: React.ComponentType<{ className?: string }>; name: string; meta: string; href: string };

const CAPTURE: Item[] = [
  { icon: QrCode, name: "QR labels", meta: "Print and scan, built in", href: "/features/qr-label-generation" },
  { icon: ScanLine, name: "Browser scanning", meta: "Any phone, nothing to install", href: "/features/browser-qr-camera-scanning" },
  { icon: Smartphone, name: "Android app", meta: "Faster scanning and photos", href: "/get-the-android-field-app" },
  { icon: MapPin, name: "Multiple locations", meta: "Sites, floors, rooms", href: "/features/sites-floors-and-rooms-hierarchy" },
];

const SHARE: Item[] = [
  { icon: FileSpreadsheet, name: "Excel & CSV", meta: "Import and export", href: "/integrations/excel-and-csv-import-export" },
  { icon: Mail, name: "Email", meta: "Gmail or your own SMTP", href: "/integrations/custom-smtp-server-setup" },
  { icon: FileText, name: "PDF reports", meta: "Monthly reports by email", href: "/analytics/scheduled-pdf-and-excel-reports" },
  { icon: Code2, name: "REST API", meta: "With API keys", href: "/integrations/rest-api-overview" },
];

function Column({ title, items, side }: { title: string; items: Item[]; side: "hub-in" | "hub-out" }) {
  return (
    <div className={side}>
      <h3 className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">{title}</h3>
      <Reveal as="ul" variant="stagger" className="space-y-3">
        {items.map((item) => (
          <li key={item.name}>
            <Link href={item.href} className="hub-link card-enterprise relative flex h-full flex-col items-center gap-2 p-3 text-center sm:flex-row sm:gap-3.5 sm:p-4 sm:text-left">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                <item.icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-bold text-[var(--text-primary)]">{item.name}</span>
                <span className="block text-[13px] text-[var(--text-muted)]">{item.meta}</span>
              </span>
            </Link>
          </li>
        ))}
      </Reveal>
    </div>
  );
}

export function IntegrationHub() {
  return (
    <div className="mx-auto grid max-w-[1060px] grid-cols-2 gap-3 lg:grid-cols-[minmax(0,1fr)_15rem_minmax(0,1fr)] lg:items-center lg:gap-10">
      <Column title="Capture" items={CAPTURE} side="hub-in" />
      <Reveal variant="media" className="order-first col-span-2 mb-4 lg:order-none lg:col-span-1 lg:mb-0">
        <div className="hub-core mx-auto flex max-w-[15rem] flex-col items-center gap-2 rounded-3xl border border-[var(--accent)]/45 bg-[var(--bg-card)] px-5 py-6 text-center text-[var(--text-primary)] shadow-[var(--shadow-elevated)] lg:py-10">
          <Boxes aria-hidden="true" className="size-9 text-[var(--accent-deep)]" />
          <p className="font-display text-lg font-bold">Your asset register</p>
          <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">One record per asset, whichever way the information comes in or goes out.</p>
        </div>
      </Reveal>
      <Column title="Share & Connect" items={SHARE} side="hub-out" />
    </div>
  );
}
