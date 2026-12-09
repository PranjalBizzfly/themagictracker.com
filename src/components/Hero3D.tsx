"use client";

import React, { useEffect, useRef } from "react";

/* Six faces of a cube, each a plain tinted pane. */
const FACES = ["front", "back", "right", "left", "top", "bottom"] as const;

function Cube({ size, className, style }: { size: number; className: string; style?: React.CSSProperties }) {
  return (
    <div className={`h3d-layer ${className}`} style={style}>
      <div className="h3d-cube" style={{ "--s": `${size}px` } as React.CSSProperties}>
        {FACES.map((f) => (
          <span key={f} className={`h3d-face h3d-${f}`} />
        ))}
      </div>
    </div>
  );
}

/** A flat label tile with a QR-like pattern, floating at its own depth. */
function Slab({ className }: { className: string }) {
  return (
    <div className={`h3d-layer ${className}`}>
      <div className="h3d-slab">
        <div className="h3d-qr">
          {Array.from({ length: 25 }).map((_, i) => (
            <i key={i} className={[0, 1, 5, 6, 3, 4, 8, 9, 15, 16, 20, 21, 18, 12, 24, 7, 13].includes(i) ? "on" : ""} />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Decorative 3D scene behind the homepage hero: rotating cubes and floating label tiles that
 * drift with the pointer. Pure CSS 3D, no WebGL. Hidden on small screens and still under
 * reduced motion.
 */
export function Hero3D() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--px", px.toFixed(3));
      el.style.setProperty("--py", py.toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * 2;
      py = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    section.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="h3d-scene">
      <div className="h3d-floor" />
      <Cube size={74} className="h3d-a" />
      <Cube size={46} className="h3d-b" />
      <Cube size={58} className="h3d-c" />
      <Cube size={34} className="h3d-f1" />
      <Cube size={40} className="h3d-f2" />
      <Slab className="h3d-d" />
      <Slab className="h3d-e" />
    </div>
  );
}
