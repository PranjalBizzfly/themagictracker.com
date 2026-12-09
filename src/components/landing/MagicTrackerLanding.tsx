"use client";

import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Reveal } from "@/components/MotionPrimitives";
import { TypedText } from "@/components/TypedText";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PricingSection } from "@/components/PricingSection";
import { HOMEPAGE_FAQS } from "@/data/site";
import { Scene } from "./Scene";
import { HeroFlow } from "./HeroFlow";
import { Mock, Zoom, type MockKind } from "./Mockups";
import { PromoPopup } from "./PromoPopup";
import { LandingFooter } from "./LandingFooter";

/* The Magic Tracker landing page. Every capability, plan note, link and answer comes from the site's own data
   (site.ts plans and FAQs, the menus and the existing pages). Screens are illustrations from the site's sample-mockup
   kit and are labelled as such. Nothing here is a customer, a statistic, a rating or an award. */

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });

const P = {
  check: "M20 6L9 17l-5-5",
  arrow: "M5 12h14M12 5l7 7-7 7",
  qr: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v7M14 20h3",
  box: "M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  wrench: "M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-2.6-.6-.6-2.6z",
  clip: "M9 12l2 2 4-4M5 4h14v17H5zM9 4V2h6v2",
  chart: "M3 3v18h18M7 15l4-4 3 3 5-6",
  phone: "M7 2h10v20H7zM11 18h2",
  key: "M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zM15.5 7.5l3 3L22 7l-3-3",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  file: "M6 2h9l5 5v15H6zM14 2v6h6",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  sheet: "M4 3h16v18H4zM4 9h16M4 15h16M10 3v18",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
  heart: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z",
  factory: "M3 21V9l6 4V9l6 4V5h6v16z",
  coin: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v12M9 9.5c0-1 1-1.5 3-1.5s3 .7 3 2-1 1.8-3 2-3 .7-3 2 1 2 3 2 3-.5 3-1.5",
  monitor: "M3 5h18v12H3zM8 21h8M12 17v4",
  build: "M4 21V4h10v17M14 9h6v12M8 8h2M8 12h2M8 16h2",
};
const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

function Btn({ children, onClick, href, kind = "primary", lg = false }: { children: ReactNode; onClick?: () => void; href?: string; kind?: "primary" | "ghost"; lg?: boolean }) {
  const cls = `mt-btn mt-btn-${kind}${lg ? " mt-btn-lg" : ""}`;
  const inner = <>{children}{kind === "primary" && <Icon d={P.arrow} size={16} />}</>;
  return href ? <Link className={cls} href={href}>{inner}</Link> : <button type="button" className={cls} onClick={onClick}>{inner}</button>;
}

const Words = ({ text, accent }: { text: string; accent?: string }) => <TypedText text={text} accent={accent} accentClass="mt-accent" />;

function Head({ kicker, title, accent, lead, center = false }: { kicker: string; title: string; accent?: string; lead?: string; center?: boolean }) {
  return (
    <Reveal variant="group" className={`mt-head${center ? " mt-head-c" : ""}`}>
      <span className="mt-kicker"><i />{kicker}</span>
      <h2 className="mt-h2"><Words text={title} accent={accent} /></h2>
      {lead && <p className="mt-lead">{lead}</p>}
    </Reveal>
  );
}

/** Pointer tilt plus a light that follows the pointer. */
function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !el.current || reduced()) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.current.style.setProperty("--ry", `${x * 12}deg`);
    el.current.style.setProperty("--rx", `${-y * 12}deg`);
    el.current.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.current.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => ["--rx", "--ry"].forEach((k) => el.current?.style.setProperty(k, "0deg"));
  return <div ref={el} className={`mt-tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>{children}<span className="mt-glow" aria-hidden="true" /></div>;
}

/** A short call to action between sections. Wording differs each time. */
function Strip({ title, text, primary, secondary }: { title: string; text: string; primary: { label: string; href: string }; secondary?: { label: string; onClick?: () => void; href?: string } }) {
  return (
    <Reveal variant="media" className="mt-strip">
      <div className="mt-strip-copy"><h3>{title}</h3><p>{text}</p></div>
      <div className="mt-strip-actions">
        <Btn href={primary.href}>{primary.label}</Btn>
        {secondary && <Btn kind="ghost" onClick={secondary.onClick} href={secondary.href}>{secondary.label}</Btn>}
      </div>
    </Reveal>
  );
}

/* ================================================================ 1. HERO */

function Hero() {
  return (
    <section className="mt-hero mt-dark" id="top" aria-labelledby="mt-h1">
      <HeroFlow className="mt-hero-scene" />
      <div className="mt-hero-shade" aria-hidden="true" />
      <div className="mt-wrap mt-hero-in">
        <div className="mt-hero-copy">
          <Reveal><span className="mt-badge"><span className="mt-dot" /> The Magic Tracker · Asset Tracking</span></Reveal>
          <h1 id="mt-h1" className="mt-h1"><Words text="Know Where Every Asset Is," accent="And What It Needs Next." /></h1>
          <Reveal delayMs={120}>
            <p className="mt-hero-lead">Asset tracking, preventive maintenance and reporting for organizations that look after equipment, from the first purchase to the last write-off.</p>
          </Reveal>
          <Reveal delayMs={180} className="mt-actions">
            <Btn href="/signup" lg>Start For Free</Btn>
            <Btn kind="ghost" lg onClick={() => scrollToId("features")}>Explore The Platform</Btn>
          </Reveal>
          <Reveal delayMs={240}>
            <ul className="mt-ticks">
              <li><Icon d={P.check} size={15} /> Free Beginner plan</li>
              <li><Icon d={P.check} size={15} /> No credit card required</li>
              <li><Icon d={P.check} size={15} /> Scan with any phone camera</li>
            </ul>
          </Reveal>
        </div>
      </div>

      {/* floating panels (illustrative, no figures) */}
      <div className="mt-holo mt-holo-a" aria-hidden="true">
        <span className="mt-holo-ico"><Icon d={P.qr} size={16} /></span>
        <span><b>Label scanned</b><small>Asset record opens</small></span>
      </div>
      <div className="mt-holo mt-holo-b" aria-hidden="true">
        <b>Service due</b>
        {["Reminder sent", "Assigned to a technician", "Logged in history"].map((s, i) => (
          <span key={s} className="mt-bar"><em>{s}</em><i style={{ ["--w" as string]: `${[88, 64, 76][i]}%`, animationDelay: `${i * 0.25}s` } as CSSProperties} /></span>
        ))}
        <small className="mt-holo-tag">Illustrative</small>
      </div>
      <div className="mt-holo mt-holo-c" aria-hidden="true">
        <span className="mt-holo-ico"><Icon d={P.users} size={16} /></span>
        <span><b>Allocated</b><small>Custody on record</small></span>
      </div>
      <button type="button" className="mt-cue" onClick={() => scrollToId("discover")} aria-label="Scroll to the interactive demo"><i /></button>
    </section>
  );
}

const TICKER = ["Asset Register", "QR Labels", "Browser Scanning", "Android Field App", "Allocations", "Preventive Maintenance", "Repairs Management", "Field Audits", "Depreciation", "Scheduled PDF & Excel Reports", "Unchangeable Activity Log", "CSV & Excel Import", "Role-Based Access", "REST API"];
function Ticker() {
  return (
    <div className="mt-ticker" aria-label="Capabilities">
      <div className="mt-ticker-track">
        {[...TICKER, ...TICKER].map((t, i) => <span key={i} aria-hidden={i >= TICKER.length}>{t}</span>)}
      </div>
    </div>
  );
}

/* ====================================================== 2. INTERACTIVE DEMO */

const DEMO_ASSETS = [
  { name: "Laptop", cat: "IT Equipment", loc: "Head Office, Floor 2", who: "Assigned to a team member", next: "Warranty check" },
  { name: "Projector", cat: "Classroom Gear", loc: "Room 4, Block A", who: "Available", next: "Filter service" },
  { name: "Generator", cat: "Facilities", loc: "Basement Plant Room", who: "Checked out to a technician", next: "Preventive service" },
] as const;

function Demo() {
  const [pick, setPick] = useState(0);
  const [phase, setPhase] = useState<"idle" | "scan" | "done">("idle");
  const [rows, setRows] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const played = useRef(false);

  const clear = () => { timers.current.forEach((t) => clearTimeout(t)); timers.current = []; };
  useEffect(() => clear, []);

  const run = useCallback(() => {
    clear();
    setRows(0); setPhase("scan");
    const slow = reduced() ? 0 : 1;
    timers.current.push(window.setTimeout(() => {
      setPhase("done");
      for (let i = 1; i <= 5; i++) timers.current.push(window.setTimeout(() => setRows(i), (slow ? 220 : 0) * i));
    }, slow ? 1500 : 0));
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !played.current) { played.current = true; timers.current.push(window.setTimeout(run, 500)); }
    }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, [run]);

  const a = DEMO_ASSETS[pick];
  const fields: [string, string][] = [["Category", a.cat], ["Location", a.loc], ["Custody", a.who], ["Status", a.who === "Available" ? "Available" : "In use"], ["Next up", a.next]];
  return (
    <section className="mt-sec mt-demo" id="discover" ref={box}>
      <div className="mt-wrap">
        <Head kicker="Interactive demo" title="Scan a label." accent="See the asset record." lead="This is how it feels: point a phone camera at an asset's QR label and its record opens. Pick an asset and try it." />
        <div className="mt-demo-grid">
          <Reveal className="mt-demo-left">
            <div className="mt-demo-pick" role="radiogroup" aria-label="Choose an asset to scan">
              {DEMO_ASSETS.map((x, i) => (
                <button key={x.name} type="button" role="radio" aria-checked={pick === i} onClick={() => { setPick(i); run(); }}>
                  <Icon d={i === 0 ? P.monitor : i === 1 ? P.cap : P.factory} size={18} />{x.name}
                </button>
              ))}
            </div>
            <div className="mt-phone" aria-hidden="true">
              <div className="mt-phone-bar" />
              <div className="mt-qr">
                <QRCodeSVG value="https://themagictracker.com/" size={150} bgColor="transparent" fgColor="currentColor" level="M" />
                <span className="mt-scanline" data-on={phase === "scan"} />
              </div>
              <p>{phase === "scan" ? "Scanning…" : phase === "done" ? "Asset found" : "Point at a label"}</p>
            </div>
            <div className="mt-demo-actions">
              <Btn onClick={run}>{phase === "idle" ? "Scan the label" : "Scan again"}</Btn>
            </div>
          </Reveal>
          <Reveal delayMs={100} className="mt-record" >
            <div className="mt-record-head">
              <span className="mt-record-ico"><Icon d={P.box} size={18} /></span>
              <div><b>{a.name}</b><small>{phase === "done" ? "Record opened from the label" : "Waiting for a scan"}</small></div>
              <span className="mt-chip">{phase === "done" ? "Live" : "—"}</span>
            </div>
            <ul aria-live="polite">
              {fields.map(([k, v], i) => (
                <li key={k} data-on={i < rows}><span>{k}</span><b>{v}</b></li>
              ))}
            </ul>
            <p className="mt-note">Illustrative. The labels and values here are examples, not a real organization&apos;s records.</p>
          </Reveal>
        </div>
        <Strip title="Ready to try it on your own assets?" text="Import your list, print labels and scan them the same day." primary={{ label: "Start Tracking Free", href: "/signup" }} />
      </div>
    </section>
  );
}

/* ================================================= 3. ENGINE (scroll-driven) */

const STAGES: { name: string; icon: string; body: string; mock: MockKind; link: [string, string] }[] = [
  { name: "Register", icon: P.box, body: "Import your spreadsheet or add assets by hand. Each asset gets one record with its tag, serial number, category, location and live status.", mock: "register", link: ["See the asset register", "/platform/asset-register"] },
  { name: "Label & Scan", icon: P.qr, body: "Generate QR labels for single assets or in batches. Anyone can scan one with a phone camera to see the asset or report a problem, with nothing to install.", mock: "qr", link: ["See QR labels", "/features/qr-label-generation"] },
  { name: "Allocate & Maintain", icon: P.wrench, body: "Hand assets to people with a record, schedule recurring maintenance before it is due and run repairs from report to resolution.", mock: "maintenance", link: ["See preventive maintenance", "/platform/preventive-maintenance"] },
  { name: "Audit & Report", icon: P.chart, body: "Verify what is really on site, see where it differs from the register and send reports by email on a schedule.", mock: "dashboard", link: ["See the dashboard", "/platform/operations-dashboard"] },
];

function Engine() {
  const stage = useRef(0);
  const [cur, setCur] = useState(0);
  const arts = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { const i = Number((e.target as HTMLElement).dataset.i); stage.current = i; setCur(i); }
    }), { rootMargin: "-42% 0px -42% 0px" });
    arts.current.forEach((a) => a && io.observe(a));
    return () => io.disconnect();
  }, []);
  return (
    <section className="mt-sec mt-engine" id="engine">
      <div className="mt-wrap">
        <Head kicker="How the engine works" title="From a list of things to a" accent="living register." lead="Four stages, one record per asset. Scroll to watch the picture change as an asset moves through them." />
        <div className="mt-engine-grid">
          <div className="mt-engine-sticky mt-dark">
            <Scene kind="core" stage={stage} className="mt-engine-scene" />
            <ol className="mt-rail" aria-label="Stages">
              {STAGES.map((s, i) => <li key={s.name} data-on={i === cur}><i />{s.name}</li>)}
            </ol>
          </div>
          <div className="mt-engine-steps">
            {STAGES.map((s, i) => (
              <article key={s.name} data-i={i} ref={(el) => { arts.current[i] = el; }} className="mt-stage" data-on={i === cur}>
                <span className="mt-stage-n">0{i + 1}</span>
                <h3><Icon d={s.icon} size={22} /> {s.name}</h3>
                <p>{s.body}</p>
                <div className="mt-frame"><Zoom label={`${s.name} sample screen`}><Mock kind={s.mock} /></Zoom></div>
                <Link className="mt-more" href={s.link[1]}>{s.link[0]} <Icon d={P.arrow} size={14} /></Link>
              </article>
            ))}
          </div>
        </div>
        <Strip title="See your own assets move through all four stages." text="The free Beginner plan covers registering, labelling and allocating." primary={{ label: "Create A Free Account", href: "/signup" }} secondary={{ label: "Compare Plans", onClick: () => scrollToId("pricing") }} />
      </div>
    </section>
  );
}

/* ============================================ 4. FEATURE SHOWCASE (tabs) */

const TABS: { key: string; label: string; icon: string; title: string; body: string; note?: string; mock: MockKind; href: string }[] = [
  { key: "register", label: "Asset Register", icon: P.box, title: "Asset register", body: "Tags, serial numbers, categories and live status for every asset, in one place instead of scattered sheets.", note: "The core asset register is on every plan, including the free Beginner plan.", mock: "register", href: "/platform/asset-register" },
  { key: "qr", label: "QR Labels", icon: P.qr, title: "QR label generation and scanning", body: "Print single or batch labels. Scan with any phone camera, with nothing to install, to see the asset or report a problem.", note: "QR labels and browser scanning are on every plan; bulk QR label export is on Premium.", mock: "qr", href: "/features/qr-label-generation" },
  { key: "allocations", label: "Allocations", icon: P.users, title: "Allocations and custody", body: "Handover records, returns and custody, so you always know who has what.", note: "Allocations and return check-in are on every plan.", mock: "allocations", href: "/platform/asset-allocations" },
  { key: "maintenance", label: "Maintenance", icon: P.wrench, title: "Preventive maintenance", body: "Recurring schedules with reminders before service is due and alerts when it is overdue.", mock: "maintenance", href: "/platform/preventive-maintenance" },
  { key: "repairs", label: "Repairs", icon: P.clip, title: "Repairs management", body: "Priority queues, estimates and vendors, from the first report to the resolved repair.", mock: "repairs", href: "/platform/repairs-management" },
  { key: "audits", label: "Field Audits", icon: P.pin, title: "Field audits and audit cycles", body: "Physical verification across sites, with discrepancies surfaced against the register.", note: "Asset audits start on the Pro plan.", mock: "audits", href: "/platform/field-audits-and-audit-cycles" },
  { key: "depreciation", label: "Depreciation", icon: P.coin, title: "Depreciation and GST credit", body: "Book values and useful life without writing formulas.", note: "Depreciation and book values are on Pro; GST input credit is on Premium.", mock: "depreciation", href: "/platform/depreciation-and-gst-credit" },
  { key: "reports", label: "Reports", icon: P.file, title: "Scheduled PDF and Excel reports", body: "Daily, weekly and monthly reports delivered by email.", note: "Scheduled reports are on Pro and Premium.", mock: "reports", href: "/analytics/scheduled-pdf-and-excel-reports" },
  { key: "android", label: "Android App", icon: P.phone, title: "Android field app", body: "Faster scanning and photo capture for staff working in the field.", note: "The Android field app is included in Premium.", mock: "android", href: "/get-the-android-field-app" },
  { key: "api", label: "REST API", icon: P.key, title: "REST API and API keys", body: "Connect your own internal systems securely with API keys.", note: "The REST API is on the Premium plan.", mock: "api", href: "/integrations/rest-api-overview" },
];

function Showcase({ tab, setTab }: { tab: string; setTab: (k: string) => void }) {
  const t = TABS.find((x) => x.key === tab) ?? TABS[0];
  const tilt = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !tilt.current || reduced()) return;
    const r = tilt.current.getBoundingClientRect();
    tilt.current.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`);
    tilt.current.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 4}deg`);
  };
  const onKey = (e: KeyboardEvent) => {
    const i = TABS.findIndex((x) => x.key === tab);
    const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null;
    if (n === null) return;
    e.preventDefault();
    const k = TABS[(n + TABS.length) % TABS.length].key;
    setTab(k);
    document.getElementById(`mt-tab-${k}`)?.focus();
  };
  return (
    <section className="mt-sec mt-showcase" id="features">
      <div className="mt-wrap">
        <Head kicker="The complete platform" title="Every part of the tracker," accent="one click away." lead="Pick a capability and the screen changes with it. All screens are illustrations built from the site's sample kit, not customer data." />
        <div className="mt-show-grid">
          <div className="mt-tabs" role="tablist" aria-label="Platform features" aria-orientation="vertical" onKeyDown={onKey}>
            {TABS.map((x) => (
              <button key={x.key} id={`mt-tab-${x.key}`} type="button" role="tab" aria-selected={x.key === tab} aria-controls="mt-tabpanel" tabIndex={x.key === tab ? 0 : -1} onClick={() => setTab(x.key)}>
                <Icon d={x.icon} size={17} /><span>{x.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-show-stage" id="mt-tabpanel" role="tabpanel" aria-labelledby={`mt-tab-${t.key}`} ref={tilt} onPointerMove={onMove} onPointerLeave={() => { tilt.current?.style.setProperty("--ry", "0deg"); tilt.current?.style.setProperty("--rx", "0deg"); }}>
            <div className="mt-show-glow" aria-hidden="true" />
            <div key={t.key} className="mt-show-card">
              <div className="mt-frame mt-frame-lg"><Zoom label={`${t.title} sample screen`}><Mock kind={t.mock} /></Zoom></div>
              <div className="mt-show-copy">
                <h3>{t.title}</h3>
                <p>{t.body}</p>
                {t.note && <small>{t.note}</small>}
                <Link className="mt-more" href={t.href}>Learn more <Icon d={P.arrow} size={14} /></Link>
              </div>
            </div>
          </div>
        </div>
        <Strip title="Found the feature you need?" text="Every plan starts with the register, labels and allocations." primary={{ label: "Try It Free", href: "/signup" }} secondary={{ label: "All Features", href: "/features" }} />
      </div>
    </section>
  );
}

/* ============================================ 5. INTEGRATIONS (orbit hub) */

const HUB = [
  { name: "QR Labels", meta: "Print and scan, built in", icon: P.qr, href: "/features/qr-label-generation" },
  { name: "Browser Scanning", meta: "Any phone, nothing to install", icon: P.phone, href: "/features/browser-qr-camera-scanning" },
  { name: "Android App", meta: "Faster scanning and photos", icon: P.phone, href: "/get-the-android-field-app" },
  { name: "Multiple Locations", meta: "Sites, floors, rooms", icon: P.pin, href: "/features/sites-floors-and-rooms-hierarchy" },
  { name: "Excel & CSV", meta: "Import and export", icon: P.sheet, href: "/integrations/excel-and-csv-import-export" },
  { name: "Email", meta: "Gmail or your own SMTP", icon: P.mail, href: "/integrations/custom-smtp-server-setup" },
  { name: "PDF Reports", meta: "Monthly reports by email", icon: P.file, href: "/analytics/scheduled-pdf-and-excel-reports" },
  { name: "REST API", meta: "With API keys", icon: P.key, href: "/integrations/rest-api-overview" },
];

function Integrations() {
  return (
    <section className="mt-sec mt-integ" id="integrations">
      <div className="mt-wrap">
        <Head kicker="Integrations" title="One register for every way" accent="information comes in or goes out." lead="Capture with labels and phones, share through spreadsheets, email, reports and the REST API." />
      </div>
      <div className="mt-hub mt-dark">
        <div className="mt-hub-ring" aria-hidden="true" />
        <div className="mt-hub-core"><span><Icon d={P.box} size={28} /></span><b>Your asset register</b><small>One record per asset</small></div>
        <ul className="mt-hub-orbit">
          {HUB.map((h, i) => (
            <li key={h.name} style={{ ["--a" as string]: `${(i / HUB.length) * 360}deg`, ["--i" as string]: i } as CSSProperties}>
              <Link href={h.href} className="mt-hub-chip"><Icon d={h.icon} size={16} />{h.name}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-wrap">
        <Reveal as="ul" variant="stagger" className="mt-hub-list">
          {HUB.map((h) => (
            <li key={h.name}>
              <Link href={h.href}><span className="mt-hub-ico"><Icon d={h.icon} size={20} /></span><span><b>{h.name}</b><small>{h.meta}</small></span></Link>
            </li>
          ))}
        </Reveal>
        <div className="mt-cta-row mt-cta-c"><Btn href="/integrations">Explore Integrations</Btn></div>
      </div>
    </section>
  );
}

/* ============================================== 6. WORKFLOW (pinned scroll) */

const FLOW: { n: string; icon: string; body: string; mock: MockKind; href: string; guide: string }[] = [
  { n: "Import", icon: P.sheet, body: "Upload a CSV or Excel file and map its columns to asset tag, name, category, brand, location, purchase date, cost and your own fields.", mock: "register", href: "/guides/importing-your-first-spreadsheet", guide: "Importing your first spreadsheet" },
  { n: "Label", icon: P.qr, body: "Print QR labels one at a time or in batches and stick them on the assets.", mock: "qr", href: "/guides/printing-and-applying-qr-labels", guide: "Printing and applying QR labels" },
  { n: "Allocate", icon: P.users, body: "Request, approve and hand over with a record of custody. Returns are checked back in.", mock: "allocations", href: "/workflows/request-approve-and-allocate-flow", guide: "Request, approve and allocate" },
  { n: "Maintain", icon: P.wrench, body: "Recurring service is scheduled with reminders, and repairs are tracked from report to resolution.", mock: "maintenance", href: "/platform/preventive-maintenance", guide: "Preventive maintenance" },
  { n: "Audit", icon: P.clip, body: "Verify assets with QR scans on site and see discrepancies against the register.", mock: "audits", href: "/guides/running-your-first-field-audit", guide: "Running your first field audit" },
];

function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  const s = Math.min(FLOW.length - 1, Math.floor(p * FLOW.length));
  const f = FLOW[s];
  return (
    <section className="mt-how" id="how-it-works" ref={ref}>
      <div className="mt-how-pin">
        <div className="mt-how-bg" aria-hidden="true" style={{ ["--hue" as string]: s } as CSSProperties} />
        <span className="mt-how-ghost" aria-hidden="true">{f.n}</span>
        <div className="mt-wrap mt-how-in">
          <div className="mt-how-copy">
            <span className="mt-kicker"><i />Step by step</span>
            <h2 className="mt-h2"><Words text="Live in an" accent="afternoon." /></h2>
            <ol className="mt-how-list">
              {FLOW.map((x, i) => <li key={x.n} data-on={i === s} data-done={i < s}><span><Icon d={x.icon} size={16} /></span><b>{x.n}</b></li>)}
            </ol>
            <p key={s} className="mt-how-body">{f.body}</p>
            <Link className="mt-more" href={f.href}>{f.guide} <Icon d={P.arrow} size={14} /></Link>
            <div className="mt-cta-row"><Btn href="/signup">Create Your Free Workspace</Btn></div>
          </div>
          <div className="mt-how-visual">
            <div key={f.mock} className="mt-frame mt-how-shot"><Zoom label={`${f.n} sample screen`}><Mock kind={f.mock} /></Zoom></div>
            <div className="mt-prog" role="progressbar" aria-label="Workflow progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p * 100)}><i style={{ width: `${p * 100}%` }} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ====================================================== 7. BEFORE vs AFTER */

const BEFORE = ["Asset status that nobody updates", "No labels to scan, only typed tags", "No reminders before service is due", "Requests and approvals over email", "Book values built from formulas", "No record of who changed what"];
const AFTER = ["Live status for every asset", "QR labels anyone can scan", "Recurring maintenance with reminders", "Request, approve and allocate in one flow", "Depreciation without a formula", "A history of every change"];

function Compare() {
  const [pos, setPos] = useState(92);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const played = useRef(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || played.current) return;
      played.current = true;
      if (reduced()) { raf = requestAnimationFrame(() => setPos(50)); return; }
      const t0 = performance.now() + 250;
      const step = (n: number) => {
        const k = Math.min(1, Math.max(0, (n - t0) / 1400));
        setPos(92 - 42 * (1 - Math.pow(1 - k, 3)));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const set = (x: number) => { const r = box.current!.getBoundingClientRect(); setPos(Math.min(96, Math.max(4, ((x - r.left) / r.width) * 100))); };
  return (
    <section className="mt-sec mt-compare" id="compare">
      <div className="mt-wrap">
        <Head center kicker="Before vs after" title="A spreadsheet" accent="vs. The Magic Tracker." lead="Drag the handle to move from a static list to a live register." />
        <Reveal variant="media">
          <div className="mt-split mt-dark" ref={box} onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); set(e.clientX); }} onPointerMove={(e) => drag.current && set(e.clientX)} onPointerUp={() => (drag.current = false)} onPointerCancel={() => (drag.current = false)}>
            <div className="mt-side mt-after">
              <span className="mt-side-tag">With The Magic Tracker</span>
              <ul>{AFTER.map((a) => <li key={a}><span className="mt-ok"><Icon d={P.check} size={13} /></span>{a}</li>)}</ul>
            </div>
            <div className="mt-side mt-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <span className="mt-side-tag">With a spreadsheet</span>
              <ul>{BEFORE.map((b) => <li key={b}><span className="mt-x">×</span>{b}</li>)}</ul>
            </div>
            <div className="mt-handle" role="slider" tabIndex={0} aria-label="Compare a spreadsheet with The Magic Tracker" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)} style={{ left: `${pos}%` }} onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((v) => Math.max(4, v - 6)); if (e.key === "ArrowRight") setPos((v) => Math.min(96, v + 6)); }}>
              <span><Icon d="M9 6l-6 6 6 6M15 6l6 6-6 6" size={16} /></span>
            </div>
          </div>
        </Reveal>
        <div className="mt-cta-row mt-cta-c"><Btn href="/the-magic-tracker-vs-spreadsheets-vs-cmms">Read The Full Comparison</Btn><Btn kind="ghost" href="/signup">Leave The Spreadsheet Behind</Btn></div>
      </div>
    </section>
  );
}

/* =========================================================== 8. AUDIENCE */

const AUDIENCE = [
  { icon: P.monitor, name: "IT Departments", body: "Laptops, monitors, warranties and onboarding.", href: "/industries-we-serve/it-departments" },
  { icon: P.build, name: "Facilities Management", body: "Furniture, HVAC, electrical and vendors.", href: "/industries-we-serve/facilities-management" },
  { icon: P.factory, name: "Manufacturing", body: "Machinery, service history and spare parts.", href: "/industries-we-serve/manufacturing-operations" },
  { icon: P.heart, name: "Healthcare", body: "Medical devices, calibration and serial tracing.", href: "/industries-we-serve/healthcare-organizations" },
  { icon: P.cap, name: "Education & Campuses", body: "Multi-campus classroom and lab gear.", href: "/industries-we-serve/education-and-campuses" },
  { icon: P.coin, name: "Finance & Audit", body: "Valuations, depreciation and exports.", href: "/industries-we-serve/finance-and-audit-teams" },
];

function Audience() {
  return (
    <section className="mt-sec mt-aud" id="audience">
      <div className="mt-wrap">
        <Head kicker="Who it is for" title="Built for teams that look after" accent="equipment." />
        <Reveal variant="stagger" className="mt-aud-grid">
          {AUDIENCE.map((a, i) => (
            <Tilt key={a.name} className="mt-aud-card">
              <span className="mt-aud-no">0{i + 1}</span>
              <span className="mt-aud-ico"><Icon d={a.icon} size={24} /></span>
              <h3>{a.name}</h3>
              <p>{a.body}</p>
              <Link className="mt-more" href={a.href}>Read the use case <Icon d={P.arrow} size={14} /></Link>
            </Tilt>
          ))}
        </Reveal>
        <div className="mt-cta-row mt-cta-c"><Btn href="/solutions">Find Your Use Case</Btn></div>
      </div>
    </section>
  );
}

/* ====================================================== 11. FINAL CTA */

function Final() {
  return (
    <section className="mt-final mt-dark" id="get-started" aria-labelledby="mt-final-h">
      <HeroFlow className="mt-final-scene" />
      <div className="mt-final-shade" aria-hidden="true" />
      <div className="mt-chip-float mt-cf-a" aria-hidden="true"><Icon d={P.qr} size={14} /> Label scanned</div>
      <div className="mt-chip-float mt-cf-b" aria-hidden="true"><Icon d={P.wrench} size={14} /> Service scheduled</div>
      <div className="mt-chip-float mt-cf-c" aria-hidden="true"><Icon d={P.check} size={14} /> Asset verified</div>
      <div className="mt-wrap mt-final-in">
        <Reveal variant="group">
          <span className="mt-kicker"><i />Get started</span>
          <h2 id="mt-final-h" className="mt-h2 mt-final-h"><Words text="Every Asset Your Organization Owns," accent="In One Place." /></h2>
          <p className="mt-lead">Start free on the Beginner plan, import your spreadsheet and print QR labels the same day.</p>
          <div className="mt-actions mt-actions-c">
            <Btn href="/signup" lg>Start Your Free Workspace</Btn>
            <Btn href="/contact" lg kind="ghost">Talk To Our Team</Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------ sticky bar after the hero */

function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => {
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 1100;
      setShow(y > 700 && !nearEnd);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className="mt-sticky" data-show={show} aria-hidden={!show}>
      <span className="mt-sticky-text"><span className="mt-dot" /> Start tracking assets on the free plan</span>
      <div className="mt-sticky-actions">
        <button type="button" className="mt-btn mt-btn-ghost" tabIndex={show ? 0 : -1} onClick={() => scrollToId("pricing")}>Pricing</button>
        <Link className="mt-btn mt-btn-primary" tabIndex={show ? 0 : -1} href="/signup">Get Started Free</Link>
      </div>
    </div>
  );
}

export function MagicTrackerLanding() {
  const [tab, setTab] = useState("register");
  const explore = () => scrollToId("features");
  return (
    <div className="mt">
      <Hero />
      <Ticker />
      <Demo />
      <Engine />
      <Showcase tab={tab} setTab={setTab} />
      <Integrations />
      <HowItWorks />
      <Compare />
      <Audience />
      <section className="mt-sec mt-pricing" id="pricing">
        <div className="mt-wrap">
          <Head center kicker="Pricing" title="Plans that start" accent="free." lead="The Beginner plan is free forever. Pro and Premium add audits, reports, depreciation and the full platform. You can change plans at any time." />
          <PricingSection />
          <div className="mt-cta-row mt-cta-c"><Btn href="/pricing/fair-price-guarantee" kind="ghost">See The Fair Price Guarantee</Btn></div>
        </div>
      </section>
      <section className="mt-sec mt-faq" id="faq">
        <div className="mt-wrap">
          <Head center kicker="FAQ" title="Questions about" accent="The Magic Tracker." />
          <FaqAccordion items={HOMEPAGE_FAQS} />
        </div>
      </section>
      <Final />
      <LandingFooter />
      <StickyCta />
      <PromoPopup onExplore={explore} />
    </div>
  );
}
