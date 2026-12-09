import React from "react";
import { Ctx, Frame, Pill, Bar, Spark, Skel, Dot, Avatar, Btn, Head, ac, grad, cardCls, muted, series } from "./kit";

export function ReportBuilder({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Report">
      <div className="grid gap-3 sm:grid-cols-[1fr_1.1fr]">
        <div className="space-y-2 max-sm:hidden">
          <div className={`text-[10px] font-semibold ${muted}`}>Columns</div>
          {c.labels.slice(0, 5).map((l, i) => (
            <div key={l} className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] px-2 py-1.5 text-[11px]"><span className="grid h-3.5 w-3.5 place-items-center rounded text-[8px] text-white" style={{ background: i < 3 ? ac(c) : "var(--border-strong)" }}>{i < 3 ? "✓" : ""}</span><span className="truncate text-[var(--text-secondary)]">{l}</span></div>
          ))}
          <div className="flex gap-1"><Pill c={c}>Pdf</Pill><Pill c={c} tone="mute">Excel</Pill><Pill c={c} tone="mute">Weekly</Pill></div>
        </div>
        <div className={`${cardCls} p-3`} style={{ transform: c.v === 2 ? "rotate(-1deg)" : undefined }}>
          <div className="flex items-center justify-between"><div className="h-3 w-16 rounded" style={{ background: grad(c) }} /><span className={`text-[9px] ${muted}`}>Page 1</span></div>
          <div className="mt-2 truncate text-xs font-bold text-[var(--text-primary)]">{c.title}</div>
          <div className="mt-2"><Spark c={c} pts={series(c, 3, 12)} h={44} /></div>
          <div className="mt-2 space-y-1.5">{[0, 1, 2, 3].map((i) => <div key={i} className="flex items-center gap-2"><Skel w="30%" /><Skel w={`${c.n(200 + i, 30, 60)}%`} /><span className={`ml-auto text-[9px] ${muted}`}>{c.n(205 + i, 10, 99)}</span></div>)}</div>
          <div className="mt-3 flex justify-end"><Btn c={c}>Download Report</Btn></div>
        </div>
      </div>
    </Frame>
  );
}

export function Timeline({ c }: { c: Ctx }) {
  const who = ["Asha", "Ravi", "Meera", "Dev", "Zoya"];
  const verbs = ["Updated", "Assigned", "Scanned", "Approved", "Moved"];
  return (
    <Frame c={c} kind="Log">
      <Head right={<Pill c={c} tone="ok">Locked Log</Pill>}>Activity Log</Head>
      <div className="mt-3 space-y-0">
        {c.labels.slice(0, 5).map((l, i) => (
          <div key={l} className={`flex gap-3 ${i > 3 ? "max-sm:hidden" : ""}`}>
            <div className="flex flex-col items-center"><Avatar c={c} i={i + c.v} s={22} /><span className="w-px flex-1 bg-[var(--border-strong)]" /></div>
            <div className="min-w-0 flex-1 pb-3"><div className="truncate text-[11px] text-[var(--text-secondary)]"><b className="text-[var(--text-primary)]">{who[c.n(210 + i, 0, 4)]}</b> {verbs[c.n(215 + i, 0, 4)]} {l}</div><div className={`font-mono text-[9px] ${muted}`}>{c.n(220 + i, 8, 17)}:{String(c.n(225 + i, 10, 59))} · Android</div></div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function Permissions({ c }: { c: Ctx }) {
  const roles = ["Admin", "Manager", "Staff", "Auditor"];
  const rows = c.labels.slice(0, 5);
  return (
    <Frame c={c} kind="Roles">
      <Head right={<Btn c={c}>New Role</Btn>}>Role Matrix</Head>
      <div className="mt-3 overflow-hidden rounded-lg border border-[var(--border-subtle)]">
        <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] bg-[var(--bg-section)] px-2 py-1.5 text-[9px] font-semibold">
          <span className={muted}>Permission</span>{roles.map((r, i) => <span key={r} className={`text-center text-[var(--text-secondary)] ${i > 2 ? "max-sm:hidden" : ""}`}>{r}</span>)}
        </div>
        {rows.map((r, ri) => (
          <div key={r} className={`grid grid-cols-[1.4fr_repeat(4,1fr)] items-center border-t border-[var(--border-subtle)] px-2 py-1.5 ${ri > 3 ? "max-sm:hidden" : ""}`}>
            <span className="truncate text-[10px] text-[var(--text-secondary)]">{r}</span>
            {roles.map((_, i) => { const on = i === 0 || c.n(230 + ri * 4 + i, 0, 9) > 4 - i; return <span key={i} className={`mx-auto h-3.5 w-6 rounded-full ${i > 2 ? "max-sm:hidden" : ""}`} style={{ background: on ? ac(c) : "var(--bg-muted)" }}><i className="block h-3.5 w-3.5 rounded-full bg-white shadow" style={{ marginLeft: on ? "auto" : 0 }} /></span>; })}
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function OrgTree({ c }: { c: Ctx }) {
  const kids = c.labels.slice(1, 5);
  return (
    <Frame c={c} kind="Structure">
      <div className="flex flex-col items-center">
        <div className={`${cardCls} flex items-center gap-2 px-3 py-2`}><span className="grid h-6 w-6 place-items-center rounded-lg text-[10px] font-bold text-white" style={{ background: grad(c) }}>{c.title.charAt(0)}</span><span className="max-w-[9rem] truncate text-[11px] font-bold text-[var(--text-primary)]">{c.labels[0]}</span></div>
        <span className="h-3 w-px bg-[var(--border-strong)]" />
        <div className="grid w-full grid-cols-2 gap-2 border-t border-[var(--border-strong)] pt-3 sm:grid-cols-4">
          {kids.map((k, i) => (
            <div key={k} className={`${cardCls} min-w-0 p-2 ${i > 1 ? "max-sm:hidden" : ""}`}><div className="truncate text-[10px] font-bold text-[var(--text-primary)]">{k}</div><div className="mt-1 flex items-center gap-1"><Dot c={c} dh={i * 45} s={6} /><span className={`text-[9px] ${muted}`}>{c.n(240 + i, 8, 160)} Assets</span></div><div className="mt-1.5 space-y-1"><Skel w="80%" /><Skel w="55%" /></div></div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function ImportMap({ c }: { c: Ctx }) {
  const cols = ["Asset Name", "Serial No", "Location", "Purchase Date", "Cost"];
  return (
    <Frame c={c} kind="Import">
      <Head right={<Pill c={c} tone="ok">{c.n(250, 80, 480)} Rows Ready</Pill>}>Match Your Columns</Head>
      <div className="mt-3 space-y-1.5">
        {cols.map((col, i) => (
          <div key={col} className={`flex items-center gap-2 text-[11px] ${i > 3 ? "max-sm:hidden" : ""}`}>
            <span className="min-w-0 flex-1 truncate rounded-md bg-[var(--bg-muted)] px-2 py-1.5 font-mono text-[10px] text-[var(--text-secondary)]">{c.labels[i].toLowerCase().replace(/ /g, "_")}</span>
            <svg width="26" height="8" viewBox="0 0 26 8" className="shrink-0"><path d="M0 4h22m0 0l-4-3m4 3l-4 3" fill="none" stroke={ac(c)} strokeWidth="1.6" strokeLinecap="round" /></svg>
            <span className="min-w-0 flex-1 truncate rounded-md border px-2 py-1.5 text-[10px] font-semibold text-[var(--text-primary)]" style={{ borderColor: ac(c, 0.5) }}>{col}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2"><div className="flex-1"><Bar c={c} pct={c.n(251, 60, 100)} /></div><Btn c={c}>Start Import</Btn></div>
    </Frame>
  );
}

export function ApiConsole({ c }: { c: Ctx }) {
  const verb = ["GET", "POST", "GET", "PUT"][c.n(260, 0, 3)];
  const slug = c.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 22).replace(/^-|-$/g, "");
  const mono = "font-mono text-[10px] leading-5";
  return (
    <Frame c={c} kind="Api">
      <div className="flex items-center gap-2 rounded-lg bg-[var(--bg-muted)] px-2 py-1.5"><Pill c={c} tone={verb === "GET" ? "ok" : "warn"}>{verb}</Pill><span className={`${mono} min-w-0 truncate text-[var(--text-secondary)]`}>/api/v1/{slug}</span><Btn c={c}>Send</Btn></div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-section)] p-2.5"><div className={`text-[9px] font-semibold ${muted}`}>Request</div><pre className={`${mono} overflow-hidden text-[var(--text-secondary)]`}>{`Authorization: Bearer ••••${c.n(261, 1000, 9999)}\nAccept: application/json`}</pre></div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-section)] p-2.5"><div className="flex items-center justify-between"><span className={`text-[9px] font-semibold ${muted}`}>Response</span><Pill c={c} tone="ok">200 Ok</Pill></div><pre className={`${mono} overflow-hidden text-[var(--text-secondary)]`}>{`{\n  "id": ${c.n(262, 100, 999)},\n  "status": "active",\n  "count": ${c.n(263, 1, 90)}\n}`}</pre></div>
      </div>
      <div className="mt-2 flex gap-1 max-sm:hidden">{c.labels.slice(0, 3).map((l) => <Pill key={l} c={c} tone="mute">{l}</Pill>)}</div>
    </Frame>
  );
}

export function IntegrationHub({ c }: { c: Ctx }) {
  const R = 62;
  return (
    <Frame c={c} kind="Hub">
      <div className="relative mx-auto h-40 w-full max-w-xs sm:h-52">
        <svg className="absolute inset-0 h-full w-full" viewBox="-100 -80 200 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          {c.labels.slice(0, 6).map((_, i) => { const a = (i / 6) * Math.PI * 2 + c.v; return <line key={i} x1="0" y1="0" x2={Math.cos(a) * R * 1.4} y2={Math.sin(a) * R} stroke={ac(c, 0.5)} strokeWidth="1.2" strokeDasharray="3 3" className="dash-flow" />; })}
          <circle r="22" fill={ac(c)} /><text y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">TMT</text>
          {c.labels.slice(0, 6).map((l, i) => { const a = (i / 6) * Math.PI * 2 + c.v; const x = Math.cos(a) * R * 1.4, y = Math.sin(a) * R; return (<g key={i}><rect x={x - 26} y={y - 8} width="52" height="16" rx="8" fill="var(--bg-card)" stroke="var(--border-strong)" /><text x={x} y={y + 3} textAnchor="middle" fontSize="7" fontWeight="600" fill="var(--text-primary)">{l.length > 11 ? l.slice(0, 10) + "." : l}</text></g>); })}
        </svg>
      </div>
      <div className="mt-2 flex items-center justify-between"><Pill c={c} tone="ok">{c.n(270, 2, 6)} Connected</Pill><Btn c={c} ghost>Add Connection</Btn></div>
    </Frame>
  );
}

export function EmailSettings({ c }: { c: Ctx }) {
  const f = [["Host", "smtp.example.com"], ["Port", String([465, 587, 25][c.n(280, 0, 2)])], ["From", "assets@example.com"], ["Security", "Tls"]];
  return (
    <Frame c={c} kind="Email">
      <Head right={<Pill c={c} tone="ok">Connected</Pill>}>{c.labels[0]}</Head>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {f.map(([k, v], i) => (<div key={k} className={i > 1 ? "max-sm:hidden" : ""}><div className={`mb-1 text-[9px] font-semibold ${muted}`}>{k}</div><div className="truncate rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-input)] px-2 py-1.5 font-mono text-[10px] text-[var(--text-secondary)]">{v}</div></div>))}
      </div>
      <div className={`${cardCls} mt-3 flex items-start gap-2 p-2.5`}><span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-white" style={{ background: grad(c) }}>✉</span><div className="min-w-0 flex-1"><div className="truncate text-[11px] font-bold text-[var(--text-primary)]">{c.labels[1]}</div><div className="mt-1 space-y-1"><Skel w="90%" /><Skel w="60%" /></div></div><Btn c={c}>Send Test</Btn></div>
    </Frame>
  );
}

export function MobileApp({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Mobile">
      <div className="flex items-center justify-center gap-4">
        <div className="w-32 rounded-[1.5rem] border-2 border-[var(--border-strong)] bg-[var(--bg-section)] p-1.5 sm:w-36">
          <div className="space-y-1.5 rounded-[1.1rem] bg-[var(--bg-card)] p-2">
            <div className="mx-auto h-1 w-8 rounded-full bg-[var(--border-strong)]" />
            <div className="truncate text-[10px] font-bold text-[var(--text-primary)]">{c.labels[0]}</div>
            <div className="relative grid h-16 place-items-center rounded-lg bg-[var(--bg-muted)]"><div className="h-9 w-9 rounded border-2" style={{ borderColor: ac(c) }} /><div className="scan-line absolute inset-x-5 top-1/2 h-0.5" style={{ background: ac(c) }} /></div>
            {c.labels.slice(1, 4).map((l, i) => <div key={l} className={`flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] px-1.5 py-1 ${i > 1 ? "max-sm:hidden" : ""}`}><Dot c={c} dh={i * 50} s={6} /><span className="truncate text-[9px] text-[var(--text-secondary)]">{l}</span></div>)}
            <div className="rounded-md py-1 text-center text-[9px] font-bold text-white" style={{ background: grad(c) }}>Scan Asset</div>
          </div>
        </div>
        <div className="hidden w-32 space-y-2 sm:block">
          {c.labels.slice(4, 7).map((l, i) => <div key={l} className={`${cardCls} p-2`}><div className="truncate text-[10px] font-semibold text-[var(--text-primary)]">{l}</div><div className="mt-1"><Bar c={c} pct={c.n(290 + i, 30, 95)} dh={i * 40} /></div></div>)}
        </div>
      </div>
    </Frame>
  );
}

export function Backup({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Export">
      <div className="space-y-2">
        {c.labels.slice(0, 4).map((l, i) => (
          <div key={l} className={`${cardCls} flex items-center gap-2.5 p-2.5 ${i > 2 ? "max-sm:hidden" : ""}`}>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[9px] font-bold" style={{ background: ac(c, 0.14, 46, i * 35), color: "var(--text-primary)" }}>{["CSV", "XLS", "PDF", "ZIP"][i]}</span>
            <div className="min-w-0 flex-1"><div className="truncate text-[11px] font-bold text-[var(--text-primary)]">{l}</div><Bar c={c} pct={i === 0 ? 100 : c.n(300 + i, 30, 100)} h={4} dh={i * 35} /></div>
            <Pill c={c} tone={i === 0 ? "ok" : "mute"}>{i === 0 ? "Ready" : "Queued"}</Pill>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function SettingsPanel({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Settings">
      <div className="grid gap-3 sm:grid-cols-[auto_1fr]">
        <div className="flex gap-1 sm:flex-col">{c.labels.slice(0, 4).map((l, i) => <span key={l} className={`max-w-[8rem] truncate rounded-md px-2 py-1 text-[10px] font-semibold ${i > 1 ? "max-sm:hidden" : ""}`} style={i === c.v ? { background: ac(c, 0.14), color: "var(--text-primary)" } : { color: "var(--text-muted)" }}>{l}</span>)}</div>
        <div className="space-y-2">
          {c.labels.slice(4, 8).map((l, i) => (
            <div key={l} className={`flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] p-2 ${i > 2 ? "max-sm:hidden" : ""}`}><div className="min-w-0 flex-1"><div className="truncate text-[11px] font-semibold text-[var(--text-primary)]">{l}</div><Skel w={`${c.n(310 + i, 40, 80)}%`} /></div>{(() => { const on = c.n(315 + i, 0, 1) === 1; return <span className="h-4 w-7 shrink-0 rounded-full p-0.5" style={{ background: on ? ac(c) : "var(--bg-muted)" }}><i className="block h-3 w-3 rounded-full bg-white shadow" style={{ marginLeft: on ? "auto" : 0 }} /></span>; })()}</div>
          ))}
          <div className="flex justify-end"><Btn c={c}>Save Changes</Btn></div>
        </div>
      </div>
    </Frame>
  );
}

