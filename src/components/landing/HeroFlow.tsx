import type { CSSProperties } from "react";

/*
 * Hero animation: an asset travels a glowing path through five stages while a
 * QR label is scanned in the middle. Pure SVG and CSS, no canvas, no script.
 * Illustration only; reduced motion shows it still (see the media query below).
 */

const STAGES = [
  { name: "Register", x: 90, y: 330 },
  { name: "Label", x: 210, y: 170 },
  { name: "Allocate", x: 360, y: 250 },
  { name: "Maintain", x: 510, y: 110 },
  { name: "Audit", x: 640, y: 240 },
] as const;

const PATH = "M90 330 C 130 200, 170 170, 210 170 S 320 260, 360 250 S 470 110, 510 110 S 600 250, 640 240";
const CYCLE = 10; // seconds

export function HeroFlow({ className = "" }: { className?: string }) {
  return (
    <div className={`hf ${className}`} aria-hidden="true">
      <svg viewBox="0 0 730 440" preserveAspectRatio="xMidYMid meet" className="hf-svg">
        <defs>
          <linearGradient id="hf-line" x1="0" x2="1">
            <stop offset="0" stopColor="#2dd4bf" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
          <radialGradient id="hf-glow">
            <stop offset="0" stopColor="#38bdf8" stopOpacity=".55" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="365" cy="230" rx="330" ry="170" fill="url(#hf-glow)" opacity=".35" className="hf-breathe" />
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx="365" cy="230" rx={120 + i * 90} ry={60 + i * 48} fill="none" stroke="#7aa7ff" strokeOpacity=".12" strokeDasharray="3 9" className="hf-orbit" style={{ animationDuration: `${40 + i * 14}s` }} />
        ))}

        <path d={PATH} fill="none" stroke="url(#hf-line)" strokeWidth="2.5" strokeLinecap="round" strokeOpacity=".35" />
        <path d={PATH} fill="none" stroke="url(#hf-line)" strokeWidth="3" strokeLinecap="round" strokeDasharray="14 18" className="hf-flow" />

        {STAGES.map((s, i) => (
          <g key={s.name} className="hf-node" style={{ "--d": `${(i * CYCLE) / STAGES.length}s` } as CSSProperties}>
            <circle cx={s.x} cy={s.y} r="26" fill="none" stroke="#38bdf8" strokeOpacity=".5" className="hf-ping" />
            <circle cx={s.x} cy={s.y} r="14" fill="#0b1630" stroke="url(#hf-line)" strokeWidth="2" />
            <circle cx={s.x} cy={s.y} r="5" fill="#5eead4" className="hf-dot" />
            <text x={s.x} y={s.y + 42} textAnchor="middle" className="hf-label">{s.name}</text>
          </g>
        ))}

        {/* the travelling asset */}
        <g>
          <circle r="22" fill="url(#hf-glow)" />
          <rect x="-9" y="-9" width="18" height="18" rx="4" fill="#e6fffb" />
          <rect x="-5" y="-5" width="4" height="4" fill="#0b1630" />
          <rect x="1" y="1" width="4" height="4" fill="#0b1630" />
          <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" path={PATH} rotate="0" />
        </g>

        {/* QR label being scanned */}
        <g transform="translate(300 300)" className="hf-float">
          <rect width="86" height="86" rx="14" fill="#0d1b3a" stroke="#7aa7ff" strokeOpacity=".45" />
          {Array.from({ length: 25 }, (_, n) => {
            const cx = n % 5;
            const cy = Math.floor(n / 5);
            const on = [0, 1, 3, 4, 5, 9, 10, 12, 14, 15, 19, 20, 21, 23, 24].includes(n);
            return on ? <rect key={n} x={13 + cx * 12} y={13 + cy * 12} width="9" height="9" rx="2" fill="#e6fffb" /> : null;
          })}
          <rect x="6" y="0" width="74" height="3" rx="1.5" fill="#5eead4" className="hf-scan" />
        </g>
      </svg>

      <style>{`
        .hf { position: absolute; inset: 0; display: flex; align-items: center; justify-content: flex-end; padding-right: 3%; pointer-events: none; }
        .hf-svg { width: min(56%, 760px); height: auto; max-height: 82%; overflow: visible; }
        .hf-label { fill: #cfe0ff; font-size: 13px; font-weight: 700; letter-spacing: .04em; opacity: .85; }
        .hf-flow { animation: hf-dash 1.6s linear infinite; }
        .hf-orbit { transform-origin: 365px 230px; animation: hf-spin linear infinite; }
        .hf-breathe { animation: hf-breathe 6s ease-in-out infinite; transform-origin: 365px 230px; }
        .hf-ping { transform-box: fill-box; transform-origin: center; animation: hf-ping 10s ease-out infinite; animation-delay: var(--d); opacity: 0; }
        .hf-dot { animation: hf-dot 10s ease-in-out infinite; animation-delay: var(--d); }
        .hf-float { animation: hf-float 7s ease-in-out infinite; }
        .hf-scan { animation: hf-scan 2.6s ease-in-out infinite; }
        @keyframes hf-dash { to { stroke-dashoffset: -32; } }
        @keyframes hf-spin { to { transform: rotate(360deg); } }
        @keyframes hf-breathe { 50% { transform: scale(1.06); opacity: .5; } }
        @keyframes hf-ping { 0% { transform: scale(.6); opacity: .9; } 22% { transform: scale(1.5); opacity: 0; } 100% { opacity: 0; } }
        @keyframes hf-dot { 0%, 100% { opacity: .35; } 8% { opacity: 1; } 30% { opacity: .35; } }
        @keyframes hf-float { 50% { transform: translate(300px, 288px); } }
        @keyframes hf-scan { 0%, 100% { transform: translateY(8px); opacity: 0; } 15%, 85% { opacity: 1; } 50% { transform: translateY(76px); } }
        @media (max-width: 760px) { .hf { justify-content: center; padding: 0; opacity: .55; } .hf-svg { width: 118%; max-height: 70%; } }
        @media (prefers-reduced-motion: reduce) { .hf *, .hf { animation: none !important; } .hf-ping { opacity: 0; } }
      `}</style>
    </div>
  );
}
