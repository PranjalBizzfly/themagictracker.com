import React from "react";
import { Ctx, Frame, Pill, Bar, Ring, Spark, Skel, Dot, Avatar, Btn, Tabs, Head, ac, grad, cardCls, muted, series } from "./kit";

const STATUS = [
  ["In Use", "ok"],
  ["In Repair", "warn"],
  ["In Stock", "acc"],
  ["Overdue", "bad"],
] as const;
const NAMES = ["Laptop", "Monitor", "Printer", "Router", "Scanner", "Drill", "Chair", "Projector"];

export function AssetRegister({ c }: { c: Ctx }) {
  const rows = c.labels.slice(0, 6);
  return (
    <Frame c={c} kind="Register">
      <div className="flex items-center justify-between gap-2">
        <Tabs c={c} items={c.labels.slice(0, 4)} active={c.v} />
        <Btn c={c}>Add Asset</Btn>
      </div>
      <div className="mt-3 overflow-hidden rounded-lg border border-[var(--border-subtle)]">
        <div className={`grid grid-cols-[1fr_auto] gap-2 bg-[var(--bg-section)] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wide sm:grid-cols-[auto_1fr_auto_auto] ${muted}`}>
          <span className="max-sm:hidden">Tag</span><span>Asset</span><span className="max-sm:hidden">Owner</span><span>Status</span>
        </div>
        {rows.map((r, i) => {
          const s = STATUS[c.n(i, 0, 3)];
          return (
            <div key={r} className={`grid grid-cols-[1fr_auto] items-center gap-2 border-t border-[var(--border-subtle)] px-3 py-2 text-[11px] sm:grid-cols-[auto_1fr_auto_auto] ${i > 3 ? "max-sm:hidden" : ""}`}>
              <span className={`font-mono text-[10px] max-sm:hidden ${muted}`}>TMT-{c.n(i + 10, 1000, 9999)}</span>
              <span className="min-w-0 truncate font-semibold text-[var(--text-primary)]">{NAMES[(c.n(i + 20, 0, 7))]} · {r}</span>
              <span className="flex items-center gap-1 max-sm:hidden"><Avatar c={c} i={i + c.v} s={16} /></span>
              <Pill c={c} tone={s[1]}>{s[0]}</Pill>
            </div>
          );
        })}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 max-sm:hidden">
        {[["Total", c.n(30, 120, 980)], ["Assigned", c.n(31, 60, 600)], ["In Repair", c.n(32, 3, 40)]].map(([k, v]) => (
          <div key={k} className={`${cardCls} p-2`}><div className={`text-[9px] ${muted}`}>{k}</div><div className="text-sm font-bold text-[var(--text-primary)]">{v}</div></div>
        ))}
      </div>
    </Frame>
  );
}

export function QrSheet({ c }: { c: Ctx }) {
  const Qr = ({ s, seed }: { s: number; seed: number }) => (
    <svg viewBox="0 0 9 9" width={s} height={s} className="block" shapeRendering="crispEdges">
      {Array.from({ length: 81 }, (_, i) => {
        const x = i % 9, y = Math.floor(i / 9);
        const corner = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
        const on = corner ? true : c.n(seed * 81 + i, 0, 9) > 4;
        return on ? <rect key={i} x={x} y={y} width="1" height="1" fill="var(--text-primary)" /> : null;
      })}
    </svg>
  );
  return (
    <Frame c={c} kind="Labels">
      <div className="grid grid-cols-[1.3fr_1fr] gap-3">
        <div>
          <Head right={<Btn c={c}>Print Sheet</Btn>}>Label Sheet</Head>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className={`${cardCls} flex flex-col items-center gap-1 p-2 ${i > 3 ? "max-sm:hidden" : ""}`}>
                <Qr s={44} seed={i + c.v} />
                <span className="w-full truncate text-center font-mono text-[8px] text-[var(--text-secondary)]">TMT-{c.n(i + 50, 1000, 9999)}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-1.5"><Bar c={c} pct={c.n(60, 40, 95)} /><div className={`text-[10px] ${muted}`}>{c.labels[0]}</div></div>
        </div>
        <div className="relative mx-auto w-full max-w-[8rem]">
          <div className="rounded-[1.4rem] border-2 border-[var(--border-strong)] bg-[var(--bg-section)] p-1.5">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[1rem] bg-[var(--bg-muted)]">
              <div className="absolute inset-4 rounded-lg border-2" style={{ borderColor: ac(c) }} />
              <div className="scan-line absolute inset-x-4 top-1/3 h-0.5" style={{ background: ac(c) }} />
              <div className="absolute inset-x-2 bottom-2 rounded-md bg-[var(--bg-card)] p-1.5"><div className="truncate text-[8px] font-bold text-[var(--text-primary)]">{c.labels[2]}</div><Skel w="70%" /></div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function Handover({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Handover">
      <div className="grid gap-3 sm:grid-cols-[1.2fr_1fr]">
        <div className={`${cardCls} p-3`}>
          <div className="flex items-center gap-2"><Avatar c={c} i={c.v} s={30} /><div className="min-w-0"><div className="truncate text-xs font-bold text-[var(--text-primary)]">{c.labels[0]}</div><div className={`text-[10px] ${muted}`}>Handover To Priya, Operations</div></div></div>
          <div className="mt-3 space-y-2">
            {c.labels.slice(1, 5).map((l, i) => (
              <div key={l} className={`flex items-center gap-2 text-[11px] ${i > 2 ? "max-sm:hidden" : ""}`}>
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded text-[9px] text-white" style={{ background: i === 3 ? "var(--border-strong)" : ac(c) }}>{i === 3 ? "" : "✓"}</span>
                <span className="min-w-0 truncate text-[var(--text-secondary)]">{l}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-2"><Pill c={c} tone="warn">Waiting For Sign Off</Pill><Btn c={c}>Send Handover</Btn></div>
        </div>
        <div className={`${cardCls} p-3 max-sm:hidden`}>
          <div className={`text-[10px] font-semibold ${muted}`}>Signature</div>
          <svg viewBox="0 0 120 50" className="mt-2 h-14 w-full"><path d="M5 35 C 20 5, 30 50, 45 25 S 70 10, 80 30 S 105 35, 115 15" fill="none" stroke={ac(c)} strokeWidth="2" strokeLinecap="round" /></svg>
          <div className="mt-2 border-t border-dashed border-[var(--border-strong)] pt-2 text-[10px] text-[var(--text-muted)]">Condition: Good</div>
          <div className="mt-2 flex gap-1"><Pill c={c} tone="ok">Signed</Pill><Pill c={c} tone="mute">Photo Added</Pill></div>
        </div>
      </div>
    </Frame>
  );
}

export function ApprovalChain({ c }: { c: Ctx }) {
  const steps = (c.steps.length >= 3 ? c.steps : c.labels).slice(0, 4);
  const done = c.n(70, 1, 3);
  return (
    <Frame c={c} kind="Approvals">
      <Head right={<Pill c={c} tone="warn">Pending</Pill>}>Request {c.n(71, 100, 899)}</Head>
      <div className="mt-3 flex items-stretch gap-2 max-sm:flex-col">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div className={`${cardCls} min-w-0 flex-1 p-2.5`}>
              <div className="flex items-center gap-2"><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: i < done ? ac(c) : "var(--border-strong)" }}>{i < done ? "✓" : i + 1}</span><Avatar c={c} i={i + 2} s={18} /></div>
              <div className="mt-2 truncate text-[11px] font-bold text-[var(--text-primary)]">{s}</div>
              <div className={`text-[10px] ${muted}`}>{i < done ? "Approved" : "Waiting"}</div>
            </div>
            {i < steps.length - 1 && <span className="self-center text-[var(--text-muted)] max-sm:hidden">→</span>}
          </React.Fragment>
        ))}
      </div>
      <div className={`${cardCls} mt-3 flex items-center justify-between gap-2 p-2.5 max-sm:hidden`}>
        <div className="min-w-0"><div className="truncate text-[11px] font-semibold text-[var(--text-primary)]">{c.labels[4]}</div><div className={`text-[10px] ${muted}`}>Over {c.n(72, 2, 90) * 1000} Needs Two Approvers</div></div>
        <div className="flex gap-1"><Btn c={c} ghost>Reject</Btn><Btn c={c}>Approve</Btn></div>
      </div>
    </Frame>
  );
}

export function MaintCalendar({ c }: { c: Ctx }) {
  const start = c.n(80, 1, 4);
  const marks = new Map<number, number>();
  for (let i = 0; i < 6; i++) marks.set(c.n(81 + i, 0, 27), i % 3);
  return (
    <Frame c={c} kind="Schedule">
      <Head right={<Pill c={c}>{c.labels[0]}</Pill>}>Service Calendar</Head>
      <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[9px]">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className={muted}>{d}</span>)}
        {Array.from({ length: 28 }, (_, i) => {
          const m = marks.get(i);
          return (
            <span key={i} className={`grid h-6 place-items-center rounded-md text-[10px] sm:h-7 ${i > 20 ? "max-sm:hidden" : ""}`} style={m !== undefined ? { background: ac(c, 0.18, 46, m * 50), color: "var(--text-primary)", fontWeight: 700 } : { color: "var(--text-secondary)" }}>
              {i + start}
            </span>
          );
        })}
      </div>
      <div className="mt-3 space-y-1.5">
        {c.labels.slice(1, 4).map((l, i) => (
          <div key={l} className="flex items-center gap-2 text-[11px]"><Dot c={c} dh={i * 50} /><span className="min-w-0 flex-1 truncate text-[var(--text-secondary)]">{l}</span><Pill c={c} tone={i === 2 ? "bad" : "mute"}>{i === 2 ? "Overdue" : `Due In ${c.n(90 + i, 2, 20)}d`}</Pill></div>
        ))}
      </div>
    </Frame>
  );
}

export function RepairKanban({ c }: { c: Ctx }) {
  const cols = ["Reported", "In Repair", "Done"];
  return (
    <Frame c={c} kind="Repairs">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {cols.map((col, ci) => (
          <div key={col} className={`rounded-lg bg-[var(--bg-section)] p-2 ${ci === 2 ? "max-sm:hidden" : ""}`}>
            <div className="mb-2 flex items-center justify-between text-[10px] font-bold text-[var(--text-primary)]">{col}<span className={muted}>{c.n(100 + ci, 2, 9)}</span></div>
            <div className="space-y-2">
              {[0, 1, 2].map((k) => (
                <div key={k} className={`${cardCls} p-2 ${k === 2 ? "max-sm:hidden" : ""}`}>
                  <div className="truncate text-[10px] font-semibold text-[var(--text-primary)]">{c.labels[(ci * 3 + k) % c.labels.length]}</div>
                  <div className="mt-1.5 flex items-center justify-between"><Pill c={c} tone={k === 0 ? "bad" : k === 1 ? "warn" : "mute"}>{k === 0 ? "High" : k === 1 ? "Medium" : "Low"}</Pill><Avatar c={c} i={ci + k} s={14} /></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function StockGauges({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Stock">
      <Head right={<Pill c={c} tone="warn">{c.n(110, 1, 4)} Low</Pill>}>Stock Levels</Head>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {c.labels.slice(0, 3).map((l, i) => {
          const p = c.n(111 + i, 12, 95);
          return (
            <div key={l} className={`${cardCls} flex flex-col items-center gap-1.5 p-2`}>
              <Ring c={c} pct={p} size={52} stroke={6} dh={p < 30 ? 160 : i * 20} />
              <span className="w-full truncate text-center text-[10px] font-semibold text-[var(--text-primary)]">{l}</span>
              <span className={`text-[9px] ${muted}`}>{c.n(115 + i, 4, 120)} Units</span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 space-y-2 max-sm:hidden">
        {c.labels.slice(3, 6).map((l, i) => (
          <div key={l}><div className="mb-1 flex justify-between text-[10px]"><span className="truncate text-[var(--text-secondary)]">{l}</span><span className={muted}>Min {c.n(120 + i, 5, 30)}</span></div><Bar c={c} pct={c.n(125 + i, 15, 90)} dh={i * 40} /></div>
        ))}
      </div>
    </Frame>
  );
}

export function AuditChecklist({ c }: { c: Ctx }) {
  const pct = c.n(130, 35, 92);
  return (
    <Frame c={c} kind="Audit">
      <div className="flex items-center gap-3">
        <Ring c={c} pct={pct} size={72} stroke={8} />
        <div className="min-w-0 flex-1"><div className="truncate text-xs font-bold text-[var(--text-primary)]">{c.labels[0]}</div><div className={`text-[10px] ${muted}`}>{c.n(131, 40, 400)} Of {c.n(132, 401, 900)} Assets Verified</div><div className="mt-2 flex gap-1"><Pill c={c} tone="ok">{c.n(133, 20, 300)} Found</Pill><Pill c={c} tone="bad">{c.n(134, 1, 12)} Missing</Pill></div></div>
      </div>
      <div className="mt-3 space-y-1.5">
        {c.labels.slice(1, 6).map((l, i) => (
          <div key={l} className={`flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-[11px] ${i > 2 ? "max-sm:hidden" : ""}`}>
            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full text-[9px] text-white" style={{ background: i < 3 ? ac(c) : "var(--border-strong)" }}>{i < 3 ? "✓" : ""}</span>
            <span className="min-w-0 flex-1 truncate text-[var(--text-secondary)]">{l}</span>
            <span className={`text-[9px] ${muted}`}>{i < 3 ? "Verified" : "Open"}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function DepreciationChart({ c }: { c: Ctx }) {
  const bars = Array.from({ length: 8 }, (_, i) => Math.max(14, 96 - i * c.n(140, 8, 11) - c.n(141 + i, 0, 4)));
  return (
    <Frame c={c} kind="Value">
      <div className="grid grid-cols-3 gap-2">
        {[["Book Value", `${c.n(150, 12, 98)}.${c.n(151, 0, 9)}L`], ["Useful Life", `${c.n(152, 3, 10)} Years`], ["Written Off", `${c.n(153, 1, 40)}`]].map(([k, v], i) => (
          <div key={k} className={`${cardCls} p-2 ${i === 2 ? "max-sm:hidden" : ""}`}><div className={`text-[9px] ${muted}`}>{k}</div><div className="text-sm font-bold text-[var(--text-primary)]">{v}</div></div>
        ))}
      </div>
      <div className="mt-3 flex h-24 items-end gap-1.5 rounded-lg bg-[var(--bg-section)] p-2 sm:h-28">
        {bars.map((b, i) => <div key={i} className="flex-1 rounded-t" style={{ height: `${b}%`, background: `linear-gradient(180deg, ${ac(c, 1, 52, 20)}, ${ac(c, 0.5)})` }} />)}
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px]"><span className="min-w-0 truncate text-[var(--text-secondary)]">{c.labels[0]}</span><Pill c={c}>{c.n(154, 10, 25)}% Per Year</Pill></div>
    </Frame>
  );
}

export function Lifecycle({ c }: { c: Ctx }) {
  const steps = (c.steps.length >= 3 ? c.steps : c.labels).slice(0, 5);
  const cur = c.n(160, 1, steps.length - 2);
  return (
    <Frame c={c} kind="Flow">
      <div className="space-y-0">
        {steps.map((s, i) => (
          <div key={s} className={`flex gap-3 ${i > 3 ? "max-sm:hidden" : ""}`}>
            <div className="flex flex-col items-center"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: i <= cur ? grad(c) : "var(--border-strong)" }}>{i < cur ? "✓" : i + 1}</span>{i < steps.length - 1 && <span className="my-0.5 w-px flex-1 bg-[var(--border-strong)]" />}</div>
            <div className={`${cardCls} mb-2 min-w-0 flex-1 p-2`}><div className="flex items-center justify-between gap-2"><span className="truncate text-[11px] font-bold text-[var(--text-primary)]">{s}</span><Pill c={c} tone={i < cur ? "ok" : i === cur ? "warn" : "mute"}>{i < cur ? "Done" : i === cur ? "Now" : "Next"}</Pill></div><Skel w={`${c.n(165 + i, 40, 85)}%`} /></div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function Dashboard({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Dashboard">
      <div className="grid grid-cols-3 gap-2">
        {c.labels.slice(0, 3).map((l, i) => (
          <div key={l} className={`${cardCls} p-2`}><div className={`truncate text-[9px] ${muted}`}>{l}</div><div className="text-base font-bold text-[var(--text-primary)]">{c.n(170 + i, 12, 980)}</div><Spark c={c} pts={series(c, i, 8)} h={22} /></div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-[1.4fr_1fr] gap-2">
        <div className={`${cardCls} p-2.5`}><Head right={<Pill c={c}>30 Days</Pill>}>{c.labels[3]}</Head><div className="mt-2"><Spark c={c} pts={series(c, 9, 14)} h={56} /></div></div>
        <div className={`${cardCls} flex flex-col items-center justify-center gap-1 p-2.5`}><Ring c={c} pct={c.n(175, 40, 96)} size={62} /><span className={`truncate text-[10px] ${muted}`}>{c.labels[4]}</span></div>
      </div>
    </Frame>
  );
}

export function Register2Files({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Files">
      <Head right={<Btn c={c}>Upload</Btn>}>Documents And Photos</Head>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className={`${cardCls} overflow-hidden ${i > 3 ? "max-sm:hidden" : ""}`}>
            <div className="grid h-14 place-items-center sm:h-16" style={{ background: i % 2 ? `linear-gradient(135deg, ${ac(c, 0.25, 55, i * 30)}, ${ac(c, 0.08)})` : "var(--bg-muted)" }}>
              {i % 2 ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={ac(c)} strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M21 16l-5-5-8 8" /></svg> : <svg width="20" height="22" viewBox="0 0 20 24" fill="none" stroke={ac(c)} strokeWidth="2"><path d="M4 2h8l6 6v14H4z" /><path d="M12 2v6h6" /></svg>}
            </div>
            <div className="truncate px-2 py-1.5 text-[10px] font-semibold text-[var(--text-primary)]">{c.labels[i]}</div>
          </div>
        ))}
      </div>
      <div className="mt-3"><Bar c={c} pct={c.n(180, 20, 80)} /><div className={`mt-1 text-[10px] ${muted}`}>{c.n(181, 2, 9)}.{c.n(182, 0, 9)} Gb Used</div></div>
    </Frame>
  );
}

export function Transfer({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Transfer">
      <div className="flex items-center gap-2 max-sm:flex-col">
        {[0, 1].map((i) => (
          <React.Fragment key={i}>
            <div className={`${cardCls} w-full min-w-0 flex-1 p-3`}><div className={`text-[9px] uppercase tracking-wide ${muted}`}>{i ? "To" : "From"}</div><div className="truncate text-xs font-bold text-[var(--text-primary)]">{c.labels[i + 5]}</div><div className="mt-2 flex items-center gap-1.5"><Dot c={c} dh={i * 60} /><span className={`text-[10px] ${muted}`}>{c.n(190 + i, 20, 300)} Assets</span></div></div>
            {i === 0 && <svg width="40" height="14" viewBox="0 0 40 14" className="shrink-0 max-sm:rotate-90"><path d="M0 7h34m0 0l-6-5m6 5l-6 5" fill="none" stroke={ac(c)} strokeWidth="2" strokeLinecap="round" className="dash-flow" strokeDasharray="4 4" /></svg>}
          </React.Fragment>
        ))}
      </div>
      <div className={`${cardCls} mt-3 p-2.5`}>
        <Head right={<Pill c={c} tone="warn">In Transit</Pill>}>{c.labels[0]}</Head>
        <div className="mt-2 space-y-1.5">{c.labels.slice(1, 4).map((l, i) => <div key={l} className={`flex items-center gap-2 text-[11px] ${i > 1 ? "max-sm:hidden" : ""}`}><Dot c={c} dh={i * 40} /><span className="min-w-0 flex-1 truncate text-[var(--text-secondary)]">{l}</span><span className={`font-mono text-[9px] ${muted}`}>TMT-{c.n(195 + i, 1000, 9999)}</span></div>)}</div>
      </div>
    </Frame>
  );
}
