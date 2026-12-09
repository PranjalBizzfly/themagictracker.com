"use client";

import React, { useEffect, useRef } from "react";

/**
 * A 3D display stage: the card tilts toward the pointer, a light sheen follows it, and two
 * plates stacked behind give it thickness. Pointer devices only; flat on touch screens and
 * under reduced motion.
 */
export function Stage3D({
  children,
  className = "",
  max = 9,
}: {
  children: React.ReactNode;
  className?: string;
  /** Largest tilt, in degrees. */
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let rx = 0;
    let ry = 0;
    let gx = 50;
    let gy = 30;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--srx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--sry", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--sgx", `${gx.toFixed(1)}%`);
      el.style.setProperty("--sgy", `${gy.toFixed(1)}%`);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      rx = (0.5 - y) * max * 2;
      ry = (x - 0.5) * max * 2;
      gx = x * 100;
      gy = y * 100;
      el.dataset.live = "";
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      delete el.dataset.live;
      rx = 0;
      ry = 0;
      gx = 50;
      gy = 30;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [max]);

  return (
    <div ref={ref} className={`stage3d ${className}`}>
      <div className="stage3d-inner">
        <span aria-hidden="true" className="stage3d-plate stage3d-plate-2" />
        <span aria-hidden="true" className="stage3d-plate stage3d-plate-1" />
        <div className="stage3d-face">{children}</div>
        <span aria-hidden="true" className="stage3d-sheen" />
      </div>
    </div>
  );
}
