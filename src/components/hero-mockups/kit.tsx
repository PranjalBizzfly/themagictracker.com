import React from "react";
import { toTitleCase } from "@/lib/text";

export interface Ctx {
  title: string;
  /** Page specific labels (capability titles first), always at least 8. */
  labels: string[];
  steps: string[];
  /** Deterministic number in [min, max] for slot i. */
  n: (i: number, min: number, max: number) => number;
  /** Layout variant 0..2. */
  v: number;
  hue: number;
}

const HUES = [174, 200, 226, 262, 318, 16, 145, 38];
const FILLERS = ["Head Office", "Warehouse", "Branch Office", "Store Room", "Workshop", "Front Desk", "Site Two", "Lab"];

export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function clean(s: string): string {
  return toTitleCase(s.replace(/\s*[–—]\s*/g, ", ").replace(/\s+/g, " ").trim());
}

export function makeCtx(slug: string, title: string, capTitles: string[], stepTitles: string[]): Ctx {
  const h = hashStr(slug || "home");
  const seen = new Set<string>();
  const labels: string[] = [];
  for (const t of [...capTitles, ...stepTitles, ...FILLERS]) {
    const c = clean(t);
    if (c && !seen.has(c)) {
      seen.add(c);
      labels.push(c);
    }
  }
  const n = (i: number, min: number, max: number) => {
    let x = (h ^ Math.imul(i + 1, 2654435761)) >>> 0;
    x = Math.imul(x ^ (x >>> 15), 2246822507) >>> 0;
    x = Math.imul(x ^ (x >>> 13), 3266489909) >>> 0;
    x = (x ^ (x >>> 16)) >>> 0;
    return min + (x % (max - min + 1));
  };
  return {
    title: clean(title),
    labels,
    steps: stepTitles.map(clean),
    n,
    v: h % 3,
    hue: HUES[(h >>> 4) % HUES.length],
  };
}

export const ac = (c: Ctx, a = 1, l = 46, dh = 0) => `hsl(${(c.hue + dh) % 360} 72% ${l}% / ${a})`;
export const grad = (c: Ctx) => `linear-gradient(135deg, ${ac(c)}, ${ac(c, 1, 52, 44)})`;

export const cardCls =
  "rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[0_10px_28px_-14px_rgba(11,27,51,0.35)]";
export const muted = "text-[var(--text-muted)]";

type Tone = "ok" | "warn" | "bad" | "acc" | "mute";
const TONE_H: Record<string, number> = { ok: 150, warn: 36, bad: 2 };

export function Pill({ c, tone = "acc", children }: { c: Ctx; tone?: Tone; children: React.ReactNode }) {
  const col = tone === "mute" ? "var(--text-muted)" : tone === "acc" ? ac(c, 1, 45) : `hsl(${TONE_H[tone]} 72% 42%)`;
  const bg = tone === "mute" ? "var(--bg-muted)" : tone === "acc" ? ac(c, 0.14) : `hsl(${TONE_H[tone]} 72% 46% / 0.15)`;
  return (
    <span
      className="inline-flex max-w-full shrink-0 items-center gap-1 truncate rounded-full px-2 py-0.5 text-[10px] font-semibold leading-4"
      style={{ background: bg, color: tone === "mute" ? col : `color-mix(in srgb, ${col} 72%, var(--text-primary))` }}
    >
      {children}
    </span>
  );
}

export function Bar({ c, pct, h = 6, dh = 0 }: { c: Ctx; pct: number; h?: number; dh?: number }) {
  return (
    <div className="w-full overflow-hidden rounded-full bg-[var(--bg-muted)]" style={{ height: h }}>
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${ac(c, 1, 46, dh)}, ${ac(c, 1, 56, dh + 30)})` }} />
    </div>
  );
}

export function Ring({ c, pct, size = 64, stroke = 7, children, dh = 0 }: { c: Ctx; pct: number; size?: number; stroke?: number; children?: React.ReactNode; dh?: number }) {
  const r = (size - stroke) / 2;
  const L = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--bg-muted)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={ac(c, 1, 48, dh)} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${(L * pct) / 100} ${L}`} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[11px] font-bold text-[var(--text-primary)]">{children ?? `${pct}%`}</div>
    </div>
  );
}

export function Spark({ c, pts, w = 120, h = 36, fill = true }: { c: Ctx; pts: number[]; w?: number; h?: number; fill?: boolean }) {
  const max = Math.max(...pts), min = Math.min(...pts);
  const xy = pts.map((p, i) => [(i / (pts.length - 1)) * w, h - 3 - ((p - min) / (max - min || 1)) * (h - 6)]);
  const d = xy.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block w-full" preserveAspectRatio="none" style={{ height: h }}>
      {fill && <path d={`${d} L${w} ${h} L0 ${h} Z`} fill={ac(c, 0.14)} />}
      <path d={d} fill="none" stroke={ac(c)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function series(c: Ctx, seed: number, len = 10, min = 20, max = 90): number[] {
  return Array.from({ length: len }, (_, i) => c.n(seed * 31 + i, min, max));
}

export function Skel({ w = "60%" }: { w?: string }) {
  return <span className="block h-1.5 rounded-full bg-[var(--bg-muted)]" style={{ width: w }} />;
}

export function Dot({ c, dh = 0, s = 8 }: { c: Ctx; dh?: number; s?: number }) {
  return <span className="inline-block shrink-0 rounded-full" style={{ width: s, height: s, background: ac(c, 1, 50, dh) }} />;
}

export function Avatar({ c, i, s = 22 }: { c: Ctx; i: number; s?: number }) {
  return <span className="inline-block shrink-0 rounded-full" style={{ width: s, height: s, background: `linear-gradient(135deg, ${ac(c, 1, 50, i * 37)}, ${ac(c, 1, 60, i * 37 + 50)})` }} />;
}

export function Btn({ c, children, ghost }: { c: Ctx; children: React.ReactNode; ghost?: boolean }) {
  return (
    <span
      className="inline-flex shrink-0 items-center rounded-lg px-2.5 py-1 text-[10px] font-semibold"
      style={ghost ? { border: "1px solid var(--border-subtle)", color: "var(--text-secondary)" } : { background: grad(c), color: "#fff" }}
    >
      {children}
    </span>
  );
}

export function Tabs({ c, items, active = 0 }: { c: Ctx; items: string[]; active?: number }) {
  return (
    <div className="flex min-w-0 gap-1 overflow-hidden">
      {items.map((t, i) => (
        <span
          key={t + i}
          className={`max-w-[7.5rem] truncate rounded-md px-2 py-1 text-[10px] font-semibold ${i > 2 ? "max-sm:hidden" : ""}`}
          style={i === active ? { background: ac(c, 0.14), color: `color-mix(in srgb, ${ac(c, 1, 45)} 70%, var(--text-primary))` } : { color: "var(--text-muted)" }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export function Head({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="min-w-0 truncate text-[11px] font-bold text-[var(--text-primary)]">{children}</span>
      {right}
    </div>
  );
}

/** Window chrome, glow, floating stat chip and the Sample Data tag. */
export function Frame({ c, kind, children, chip = true }: { c: Ctx; kind: string; children: React.ReactNode; chip?: boolean }) {
  const left = c.v === 1;
  return (
    <div role="img" aria-label={`Sample mockup of ${c.title}`} className="relative mx-auto w-full min-w-0 max-w-md pb-4 md:max-w-none">
      <div aria-hidden="true">
        <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] blur-2xl" style={{ background: `radial-gradient(60% 60% at 30% 20%, ${ac(c, 0.28)}, transparent), radial-gradient(50% 50% at 80% 90%, ${ac(c, 0.2, 50, 60)}, transparent)` }} />
        <div className={`${cardCls} relative overflow-hidden backdrop-blur`} style={{ background: "color-mix(in srgb, var(--bg-card) 94%, transparent)" }}>
          <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-section)] px-3 py-2">
            <span className="flex gap-1">
              <i className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <i className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <i className="h-2 w-2 rounded-full" style={{ background: ac(c) }} />
            </span>
            <span className="min-w-0 flex-1 truncate text-center text-[10px] font-semibold text-[var(--text-secondary)]">{c.title}</span>
            <span className="shrink-0 rounded-full border border-[var(--border-subtle)] px-1.5 py-0.5 text-[8px] font-semibold text-[var(--text-muted)]">Sample Data</span>
          </div>
          <div className="relative max-h-[17rem] overflow-hidden p-3 sm:max-h-[22rem] sm:p-4 md:max-h-[24rem]">{children}</div>
        </div>
        {chip && (
          <div
            className={`${cardCls} float-card absolute -bottom-1 z-10 hidden w-36 items-center gap-2 p-2 sm:flex ${left ? "left-2" : "right-2"}`}
            style={{ "--float-y": "-6px", "--float-dur": `${4 + c.n(90, 0, 20) / 10}s` } as React.CSSProperties}
          >
            <Ring c={c} pct={c.n(91, 55, 97)} size={34} stroke={4} />
            <span className="min-w-0 text-[10px] leading-tight">
              <b className="block truncate text-[var(--text-primary)]">{c.labels[1] ?? kind}</b>
              <span className={muted}>On Track</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
