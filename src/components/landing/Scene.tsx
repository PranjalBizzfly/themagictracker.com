"use client";

import { useEffect, useRef, useState, type MutableRefObject, type ReactNode } from "react";

/* Decorative 2D-canvas scenes (no WebGL, no extra dependency):
     globe - a rotating dot globe with moving arcs, for the hero and the closing call to action
     core  - a point cloud that morphs between four shapes as the "engine" stage changes
   They draw only while on screen, draw one still frame for reduced motion, and fall back to a CSS glow if canvas is missing.
   Nothing here is data: it is illustration. */

type V3 = [number, number, number];

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const norm = (v: V3): V3 => {
  const l = Math.hypot(...v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

function buildGlobe(mobile: boolean) {
  const rand = rng(7);
  const N = mobile ? 2600 : 6200;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const land: V3[] = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const x = Math.cos(th) * r;
    const z = Math.sin(th) * r;
    const n = Math.sin(x * 2.3 + 1.2) * Math.cos(y * 2.9 - 0.4) + Math.sin(z * 3.1 + x * 1.7) * 0.7 + Math.sin((x + y) * 4.3) * 0.35;
    if (n > 0.1) land.push([x, y, z]);
  }
  const hot: V3[] = Array.from({ length: mobile ? 22 : 40 }, () => land[Math.floor(rand() * land.length)]);
  const SEG = 36;
  const arcs: V3[][] = [];
  for (let k = 0; k < (mobile ? 9 : 15); k++) {
    const a = hot[Math.floor(rand() * hot.length)];
    const b = hot[Math.floor(rand() * hot.length)];
    if (a === b) continue;
    const ang = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
    const lift = 0.08 + ang * 0.18;
    arcs.push(
      Array.from({ length: SEG + 1 }, (_, i) => {
        const t = i / SEG;
        const p = norm([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
        const s = 1.004 + Math.sin(Math.PI * t) * lift;
        return [p[0] * s, p[1] * s, p[2] * s] as V3;
      }),
    );
  }
  return { land, hot, arcs, SEG };
}

const CORE_N = 420;
function buildCoreShapes(): V3[][] {
  const rand = rng(3);
  const sphere: V3[] = Array.from({ length: CORE_N }, (_, i) => {
    const y = 1 - (i / (CORE_N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = Math.PI * (3 - Math.sqrt(5)) * i;
    return [Math.cos(th) * r * 0.95, y * 0.95, Math.sin(th) * r * 0.95];
  });
  const rings: V3[] = Array.from({ length: CORE_N }, (_, i) => {
    const ring = i % 6;
    const k = Math.floor(i / 6);
    const a = (k / (CORE_N / 6)) * Math.PI * 2;
    const rad = 0.55 + (ring === 0 || ring === 5 ? 0 : 0.28) + (ring % 2) * 0.08;
    return [Math.cos(a) * rad, (ring - 2.5) * 0.3, Math.sin(a) * rad];
  });
  const bars: V3[] = Array.from({ length: CORE_N }, (_, i) => {
    const bar = i % 30;
    const k = Math.floor(i / 30);
    const a = (bar / 30) * Math.PI * 2;
    const h = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(bar * 1.7 + 1));
    return [Math.cos(a) * 0.9, -0.5 + (k / 13) * h * 1.2, Math.sin(a) * 0.9];
  });
  const grid: V3[] = Array.from({ length: CORE_N }, (_, i) => {
    const x = i % 8, y = Math.floor(i / 8) % 8, z = Math.floor(i / 64);
    return [(x - 3.5) * 0.24 + (rand() - 0.5) * 0.01, (y - 3.5) * 0.24, (z - 3) * 0.24];
  });
  return [sphere, rings, bars, grid];
}
const STAGE_RGB: [number, number, number][] = [[45, 212, 200], [96, 165, 250], [167, 139, 250], [110, 231, 183]];

type Props = {
  kind: "globe" | "core";
  className?: string;
  stage?: MutableRefObject<number>;
  speed?: number;
  /** Desktop only: shifts the globe sideways, as a share of the width, so copy can sit beside it. */
  shiftX?: number;
  children?: ReactNode;
};

export function Scene({ kind, className = "", stage, speed = 0.06, shiftX = 0, children }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [ok, setOk] = useState(true);

  useEffect(() => {
    const el = wrap.current, canvas = cv.current;
    const ctx = canvas?.getContext("2d");
    if (!el || !canvas || !ctx) { setTimeout(() => setOk(false), 0); return; }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mobile = window.matchMedia("(max-width: 768px)").matches;
    let w = 0, h = 0, dpr = 1;
    let vis = false;
    let raf = 0;
    const t0 = performance.now();
    let yaw = -1.2, last = t0;
    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    let globe = kind === "globe" ? buildGlobe(mobile) : null;
    const shapes = kind === "core" ? buildCoreShapes() : null;
    const cur: V3[] = shapes ? shapes[0].map((p) => [...p] as V3) : [];
    const col = [...STAGE_RGB[0]];
    let st = 0;

    let draw: (now: number) => void = () => {};
    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const drawGlobe = (now: number) => {
      if (!globe) return;
      const wide = w > 900;
      const R = Math.min(w, h) * (wide ? 0.4 : 0.36);
      const cx = w / 2 + (wide ? shiftX * w * 0.5 : 0), cy = h / 2;
      const cam = 3.4;
      const pitch = 0.32 + ptr.y * 0.12;
      const ry = yaw + ptr.x * 0.3;
      const cyw = Math.cos(ry), syw = Math.sin(ry), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const proj = (p: V3, lift = 1): [number, number, number] => {
        const x = p[0] * lift, y = p[1] * lift, z = p[2] * lift;
        const x1 = x * cyw + z * syw, z1 = -x * syw + z * cyw;
        const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
        const s = cam / (cam - z2);
        return [cx + x1 * R * s, cy - y2 * R * s, z2];
      };
      const g = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.45);
      g.addColorStop(0, "rgba(45,212,200,.22)"); g.addColorStop(1, "rgba(45,212,200,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.45, 0, 7); ctx.fill();
      const size = mobile ? 1.9 : 1.5;
      ctx.fillStyle = "rgba(80,140,255,.22)";
      for (const p of globe.land) { const [x, y, z] = proj(p); if (z < 0) ctx.fillRect(x, y, size, size); }
      ctx.fillStyle = "#050b18"; ctx.beginPath(); ctx.arc(cx, cy, R * 0.985, 0, 7); ctx.fill();
      for (const p of globe.land) {
        const [x, y, z] = proj(p);
        if (z < 0) continue;
        ctx.fillStyle = `rgba(80,150,255,${0.35 + z * 0.5})`;
        ctx.fillRect(x, y, size * (0.8 + z * 0.5), size * (0.8 + z * 0.5));
      }
      ctx.lineWidth = 1; ctx.strokeStyle = "rgba(139,123,255,.4)";
      for (const a of globe.arcs) {
        ctx.beginPath(); let started = false;
        for (const p of a) { const [x, y, z] = proj(p); if (z < -0.05) { started = false; continue; } if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.fillStyle = "#7fe7ff";
      for (const p of globe.hot) { const [x, y, z] = proj(p, 1.004); if (z > 0) { ctx.beginPath(); ctx.arc(x, y, (mobile ? 2.4 : 2) + z, 0, 7); ctx.fill(); } }
      ctx.fillStyle = "#fff";
      const tt = (now - t0) / 1000;
      globe.arcs.forEach((a, i) => { const k = Math.floor(((tt * 0.22 + i * 0.173) % 1) * globe!.SEG); const [x, y, z] = proj(a[k]); if (z > 0) { ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 7); ctx.fill(); } });
    };

    const drawCore = (now: number, dt: number) => {
      if (!shapes) return;
      const target = Math.round(stage?.current ?? 0);
      if (target !== st) st = Math.max(0, Math.min(3, target));
      const k = reduced ? 1 : 1 - Math.exp(-dt * 3.2);
      const tgt = shapes[st];
      for (let i = 0; i < CORE_N; i++) for (let a = 0; a < 3; a++) cur[i][a] += (tgt[i][a] - cur[i][a]) * k;
      for (let a = 0; a < 3; a++) col[a] += (STAGE_RGB[st][a] - col[a]) * k;
      const R = Math.min(w, h) * 0.34;
      const cx = w / 2, cy = h / 2, cam = 3.2;
      const tt = (now - t0) / 1000;
      const ry = tt * 0.35 + ptr.x * 0.6, pitch = 0.35 - ptr.y * 0.3;
      const cyw = Math.cos(ry), syw = Math.sin(ry), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const c = `${col[0] | 0},${col[1] | 0},${col[2] | 0}`;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.5);
      g.addColorStop(0, `rgba(${c},.3)`); g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.5, 0, 7); ctx.fill();
      ctx.strokeStyle = `rgba(${c},.35)`; ctx.lineWidth = 1;
      for (const [rad, tilt] of [[1.25, 0.35], [1.55, -0.5]] as const) { ctx.beginPath(); ctx.ellipse(cx, cy, R * rad, R * rad * Math.abs(Math.sin(tilt + 0.9)), tilt, 0, 7); ctx.stroke(); }
      const pts = cur.map((p) => {
        const x1 = p[0] * cyw + p[2] * syw, z1 = -p[0] * syw + p[2] * cyw;
        const y2 = p[1] * cp - z1 * sp, z2 = p[1] * sp + z1 * cp;
        const s = cam / (cam - z2);
        return [cx + x1 * R * s, cy - y2 * R * s, z2] as V3;
      }).sort((a, b) => a[2] - b[2]);
      for (const [x, y, z] of pts) { ctx.fillStyle = `rgba(${c},${0.35 + (z + 1) * 0.32})`; const s = 1.6 + (z + 1) * 1.3; ctx.fillRect(x - s / 2, y - s / 2, s, s); }
    };

    draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (kind === "globe") drawGlobe(now); else drawCore(now, dt);
    };
    const loop = (now: number) => {
      raf = 0;
      if (!vis) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      if (kind === "globe") yaw += dt * speed;
      ptr.x += (ptr.tx - ptr.x) * 0.06; ptr.y += (ptr.ty - ptr.y) * 0.06;
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!reduced && vis && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };

    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) { start(); if (reduced) draw(performance.now()); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } }, { rootMargin: "80px" });
    io.observe(el);
    const ro = new ResizeObserver(() => { const m = window.matchMedia("(max-width: 768px)").matches; if (m !== mobile) { mobile = m; if (kind === "globe") globe = buildGlobe(mobile); } resize(); });
    ro.observe(el);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      ptr.tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ptr.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const host = (el.closest("section") as HTMLElement | null) ?? el;
    host.addEventListener("pointermove", move);
    resize();
    return () => { io.disconnect(); ro.disconnect(); host.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, [kind, speed, shiftX, stage]);

  return (
    <div ref={wrap} className={`mt-scene ${className}`} aria-hidden="true">
      {ok ? <canvas ref={cv} className="mt-canvas" /> : <div className="mt-fallback" />}
      {children}
    </div>
  );
}
