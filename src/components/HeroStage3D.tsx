"use client";

import React, { useEffect, useRef } from "react";

/**
 * The hero's 3D stage. Its children sit at different depths (see hero3d.css) and the whole
 * assembly turns with the pointer. Off for touch screens, narrow screens and reduced motion,
 * where the children simply lie flat in a row.
 */
export function HeroStage3D({ children, className = "" }: { children: React.ReactNode; className?: string }) {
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
      el.style.setProperty("--hx", px.toFixed(3));
      el.style.setProperty("--hy", py.toFixed(3));
    };
    const onMove = (e: Event) => {
      const p = e as PointerEvent;
      const r = section.getBoundingClientRect();
      px = ((p.clientX - r.left) / r.width - 0.5) * 2;
      py = ((p.clientY - r.top) / r.height - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      px = 0;
      py = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={`hs3d ${className}`}>
      <div className="hs3d-inner">{children}</div>
    </div>
  );
}
