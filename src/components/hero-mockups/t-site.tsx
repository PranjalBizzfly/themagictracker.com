import React from "react";
import { Ctx, Frame, Pill, Ring, Spark, Skel, Dot, Avatar, Btn, Head, ac, grad, cardCls, muted, series } from "./kit";

export function PricingCards({ c }: { c: Ctx }) {
  const plans = ["Beginner", "Pro", "Premium"];
  const hi = c.n(320, 0, 2);
  return (
    <Frame c={c} kind="Plans">
      <div className="grid grid-cols-3 gap-2">
        {plans.map((p, i) => (
          <div key={p} className={`${cardCls} relative p-2.5 ${i === hi ? "sm:-translate-y-1" : ""}`} style={i === hi ? { borderColor: ac(c, 0.7), boxShadow: `0 14px 30px -14px ${ac(c, 0.6)}` } : undefined}>
            {i === hi && <span className="absolute -top-2 left-2 rounded-full px-1.5 py-0.5 text-[8px] font-bold text-white" style={{ background: grad(c) }}>Popular</span>}
            <div className="text-[10px] font-bold text-[var(--text-primary)]">{p}</div>
            <div className="mt-1 text-base font-extrabold text-[var(--text-primary)]">{i === 0 ? "Free" : `${c.n(321 + i, 2, 9)}9`}</div>
            <div className="mt-2 space-y-1.5">{c.labels.slice(i, i + 3).map((l, k) => <div key={l} className={`flex items-center gap-1 text-[9px] text-[var(--text-secondary)] ${k > 1 ? "max-sm:hidden" : ""}`}><span style={{ color: ac(c) }}>✓</span><span className="truncate">{l}</span></div>)}</div>
            <div className="mt-2"><Btn c={c} ghost={i !== hi}>Choose</Btn></div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function CompareTable({ c }: { c: Ctx }) {
  const cols = ["Spreadsheet", "Cmms", "Magic Tracker"];
  return (
    <Frame c={c} kind="Compare">
      <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)]">
        <div className="grid grid-cols-[1.5fr_repeat(3,1fr)] bg-[var(--bg-section)] px-2 py-1.5 text-[9px] font-bold text-[var(--text-secondary)]"><span>Feature</span>{cols.map((x, i) => <span key={x} className="truncate text-center" style={i === 2 ? { color: ac(c, 1, 42) } : undefined}>{x}</span>)}</div>
        {c.labels.slice(0, 6).map((l, r) => (
          <div key={l} className={`grid grid-cols-[1.5fr_repeat(3,1fr)] items-center border-t border-[var(--border-subtle)] px-2 py-1.5 text-center text-[10px] ${r > 3 ? "max-sm:hidden" : ""}`}>
            <span className="truncate text-left text-[var(--text-secondary)]">{l}</span>
            {[0, 1, 2].map((i) => { const y = i === 2 || c.n(330 + r * 3 + i, 0, 9) > 4 + i; return <span key={i} style={{ color: y ? ac(c) : "var(--text-muted)" }}>{y ? "✓" : "○"}</span>; })}
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function SecurityLayers({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Security">
      <div className="flex items-center gap-4">
        <div className="relative grid h-28 w-28 shrink-0 place-items-center">
          {[0, 1, 2].map((i) => <span key={i} className="absolute rounded-full border" style={{ inset: i * 14, borderColor: ac(c, 0.55 - i * 0.12), background: ac(c, 0.05) }} />)}
          <svg width="34" height="38" viewBox="0 0 24 28" fill="none" stroke={ac(c)} strokeWidth="2" className="relative"><path d="M12 2l9 4v7c0 6-4 10-9 13C7 23 3 19 3 13V6z" fill={ac(c, 0.15)} /><path d="M8 13l3 3 5-6" /></svg>
        </div>
        <div className="min-w-0 flex-1 space-y-2">{c.labels.slice(0, 4).map((l, i) => <div key={l} className={`flex items-center gap-2 text-[11px] ${i > 2 ? "max-sm:hidden" : ""}`}><Dot c={c} dh={i * 30} /><span className="min-w-0 flex-1 truncate text-[var(--text-secondary)]">{l}</span><Pill c={c} tone="ok">On</Pill></div>)}</div>
      </div>
      <div className={`${cardCls} mt-3 flex items-center gap-2 p-2.5 max-sm:hidden`}><Ring c={c} pct={c.n(340, 70, 99)} size={36} stroke={4} /><div className="min-w-0 text-[10px]"><b className="block truncate text-[var(--text-primary)]">{c.labels[4]}</b><span className={muted}>Every Change Is Recorded</span></div></div>
    </Frame>
  );
}

export function GlossaryCard({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Terms">
      <div className="flex items-center gap-1 text-[10px] font-bold">{"ABCDEFGHIJ".split("").map((l, i) => <span key={l} className={`grid h-5 w-5 place-items-center rounded ${i > 6 ? "max-sm:hidden" : ""}`} style={i === c.n(350, 0, 6) ? { background: grad(c), color: "#fff" } : { color: "var(--text-muted)" }}>{l}</span>)}</div>
      <div className="mt-3 space-y-2">
        {c.labels.slice(0, 4).map((l, i) => (
          <div key={l} className={`${cardCls} p-2.5 ${i > 2 ? "max-sm:hidden" : ""}`}><div className="flex items-center justify-between gap-2"><span className="truncate text-xs font-bold text-[var(--text-primary)]">{l}</span><Pill c={c} tone="mute">Term</Pill></div><div className="mt-1.5 space-y-1"><Skel w="92%" /><Skel w={`${c.n(351 + i, 40, 80)}%`} /></div></div>
        ))}
      </div>
    </Frame>
  );
}

export function FaqChat({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Help">
      <div className="space-y-2.5">
        {c.labels.slice(0, 3).map((l, i) => (
          <React.Fragment key={l}>
            <div className={`ml-auto max-w-[80%] rounded-2xl rounded-br-sm px-3 py-2 text-[11px] font-semibold text-white ${i > 1 ? "max-sm:hidden" : ""}`} style={{ background: grad(c) }}>How Does {l} Work?</div>
            <div className={`${cardCls} flex max-w-[88%] items-start gap-2 p-2.5 ${i > 1 ? "max-sm:hidden" : ""}`}><Avatar c={c} i={i + 3} s={20} /><div className="min-w-0 flex-1 space-y-1.5"><Skel w="95%" /><Skel w={`${c.n(360 + i, 50, 85)}%`} /></div></div>
          </React.Fragment>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-1.5"><span className={`flex-1 truncate text-[10px] ${muted}`}>Ask A Question</span><Btn c={c}>Send</Btn></div>
    </Frame>
  );
}

export function Ticket({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Support">
      <div className="grid gap-3 sm:grid-cols-[1.2fr_1fr]">
        <div className={`${cardCls} p-3`}>
          <Head right={<Pill c={c} tone="warn">Open</Pill>}>Ticket {c.n(370, 1000, 9999)}</Head>
          <div className="mt-2 truncate text-[11px] text-[var(--text-secondary)]">{c.labels[0]}</div>
          <div className="mt-2 space-y-1.5"><Skel w="95%" /><Skel w="75%" /></div>
          <div className="mt-3 flex items-center gap-2"><Avatar c={c} i={c.v} s={20} /><span className={`text-[10px] ${muted}`}>Reply Within {c.n(371, 2, 24)} Hours</span></div>
        </div>
        <div className="space-y-2 max-sm:hidden">{c.labels.slice(1, 4).map((l, i) => <div key={l} className={`${cardCls} flex items-center gap-2 p-2`}><Dot c={c} dh={i * 50} /><span className="min-w-0 flex-1 truncate text-[10px] font-semibold text-[var(--text-primary)]">{l}</span></div>)}</div>
      </div>
    </Frame>
  );
}

export function ReportForm({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Form">
      <Head right={<Pill c={c} tone="ok">Private</Pill>}>{c.labels[0]}</Head>
      <div className="mt-3 space-y-2.5">
        <div className="flex flex-wrap gap-1.5">{c.labels.slice(1, 5).map((l, i) => <span key={l} className={`rounded-full border px-2 py-1 text-[10px] font-semibold ${i > 2 ? "max-sm:hidden" : ""}`} style={i === c.v ? { borderColor: ac(c), background: ac(c, 0.12), color: "var(--text-primary)" } : { borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}>{l}</span>)}</div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-input)] p-2.5"><div className="space-y-1.5"><Skel w="95%" /><Skel w="80%" /><Skel w="45%" /></div></div>
        <div className="flex items-center justify-between"><span className={`text-[10px] ${muted}`}>Your Name Is Optional</span><Btn c={c}>Submit Report</Btn></div>
      </div>
    </Frame>
  );
}

export function LegalDoc({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Legal">
      <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
        <div className="space-y-1 max-sm:hidden">{c.labels.slice(0, 6).map((l, i) => <div key={l} className="truncate rounded-md px-2 py-1 text-[10px] font-semibold" style={i === c.v ? { background: ac(c, 0.14), color: "var(--text-primary)" } : { color: "var(--text-muted)" }}>{i + 1}. {l}</div>)}</div>
        <div className={`${cardCls} p-3`}>
          <Head right={<Pill c={c} tone="mute">Version {c.n(380, 1, 4)}.{c.n(381, 0, 9)}</Pill>}>{c.title}</Head>
          <div className="mt-3 space-y-3">{[0, 1, 2].map((i) => <div key={i} className={`space-y-1.5 ${i > 1 ? "max-sm:hidden" : ""}`}><div className="text-[10px] font-bold text-[var(--text-primary)]">{i + 1}. {c.labels[i]}</div><Skel w="96%" /><Skel w="90%" /><Skel w={`${c.n(382 + i, 40, 75)}%`} /></div>)}</div>
        </div>
      </div>
    </Frame>
  );
}

export function Directory({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Directory">
      <div className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-1.5"><span className={`flex-1 truncate text-[10px] ${muted}`}>Search {c.labels[0]}</span><Pill c={c}>{c.n(390, 8, 90)} Listed</Pill></div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {c.labels.slice(1, 7).map((l, i) => (
          <div key={l} className={`${cardCls} p-2.5 ${i > 1 ? "max-sm:hidden" : ""}`}><div className="flex items-center gap-2"><Avatar c={c} i={i + c.v} s={24} /><div className="min-w-0"><div className="truncate text-[11px] font-bold text-[var(--text-primary)]">{l}</div><div className={`text-[9px] ${muted}`}>{["Reseller", "Service", "Supplier"][c.n(395 + i, 0, 2)]}</div></div></div><div className="mt-2 flex items-center justify-between"><Pill c={c} tone="ok">Verified</Pill><span className="text-[9px]" style={{ color: ac(c, 1, 45) }}>{"★".repeat(c.n(400 + i, 4, 5))}</span></div></div>
        ))}
      </div>
    </Frame>
  );
}

export function DealBanner({ c }: { c: Ctx }) {
  const off = c.n(410, 10, 40);
  return (
    <Frame c={c} kind="Offer">
      <div className="relative overflow-hidden rounded-xl p-4 text-white" style={{ background: `linear-gradient(135deg, ${ac(c, 1, 38)}, ${ac(c, 1, 50, 60)})` }}>
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/15" />
        <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">Limited Offer</div>
        <div className="mt-1 text-3xl font-extrabold leading-none sm:text-4xl">{off}% Off</div>
        <div className="mt-1 max-w-[16rem] truncate text-xs font-semibold opacity-90">{c.title}</div>
        <div className="mt-3 flex gap-1.5">{[c.n(411, 1, 9), c.n(412, 0, 23), c.n(413, 0, 59)].map((t, i) => <span key={i} className="rounded-md bg-white/20 px-2 py-1 text-center text-xs font-bold">{String(t).padStart(2, "0")}<small className="block text-[8px] font-medium opacity-80">{["Days", "Hours", "Mins"][i]}</small></span>)}</div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 max-sm:hidden">{c.labels.slice(0, 2).map((l) => <div key={l} className={`${cardCls} flex items-center gap-2 p-2`}><span style={{ color: ac(c) }}>✓</span><span className="truncate text-[10px] font-semibold text-[var(--text-primary)]">{l}</span></div>)}</div>
    </Frame>
  );
}

export function NewsCards({ c }: { c: Ctx }) {
  return (
    <Frame c={c} kind="Stories">
      <div className="grid grid-cols-[1.3fr_1fr] gap-2">
        <div className={`${cardCls} overflow-hidden`}><div className="h-20 sm:h-24" style={{ background: `linear-gradient(135deg, ${ac(c, 0.5, 52)}, ${ac(c, 0.15, 60, 70)})` }} /><div className="p-2.5"><Pill c={c}>Featured</Pill><div className="mt-1.5 line-clamp-2 text-[11px] font-bold text-[var(--text-primary)]">{c.labels[0]}</div><div className="mt-1.5 space-y-1"><Skel w="90%" /><Skel w="60%" /></div></div></div>
        <div className="space-y-2">{c.labels.slice(1, 4).map((l, i) => <div key={l} className={`${cardCls} p-2 ${i > 1 ? "max-sm:hidden" : ""}`}><div className={`text-[9px] ${muted}`}>{c.n(420 + i, 1, 28)} Min Read</div><div className="line-clamp-2 text-[10px] font-bold text-[var(--text-primary)]">{l}</div></div>)}</div>
      </div>
      <div className="mt-3 flex items-center gap-2 max-sm:hidden"><Spark c={c} pts={series(c, 7, 10)} h={26} /></div>
    </Frame>
  );
}
