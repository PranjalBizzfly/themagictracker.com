"use client";

import { useEffect } from "react";

/* Anything matching this gets a pointer-driven perspective tilt with a moving highlight. */
const SELECTOR = [
  ".card-enterprise",
  ".depth-card",
  "main [class*='rounded-2xl'][class*='border']",
  "main [class*='rounded-3xl'][class*='border']",
  "main [class*='rounded-xl'][class*='border'][class*='bg-']",
].join(", ");
const MAX = 7;

/**
 * Site-wide 3D card depth. One delegated listener tilts whichever card the pointer is over,
 * so every page picks it up without wrapping components. Mouse and pen only; off for touch
 * screens and for people who ask for reduced motion.
 */
export function Depth3D() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || calm.matches) return;

    let active: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.removeAttribute("data-tilt");
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
      el.style.removeProperty("--gx");
      el.style.removeProperty("--gy");
    };

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      let target = (e.target as Element | null)?.closest?.(SELECTOR) as HTMLElement | null;
      // Big panels and wrappers that hold other cards stay still; only the small cards inside tilt.
      if (target && (target.closest("[data-flat]") || target.offsetWidth > 640 || target.offsetHeight > 460 || target.querySelector(SELECTOR))) {
        target = null;
      }
      if (target !== active) {
        reset(active);
        active = target;
      }
      if (!active) return;
      const r = active.getBoundingClientRect();
      // Very large panels would swing too far, so the angle shrinks with size.
      const scale = Math.min(1, 520 / Math.max(r.width, r.height));
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      active.dataset.tilt = "";
      active.style.setProperty("--rx", `${((0.5 - y) * MAX * 2 * scale).toFixed(2)}deg`);
      active.style.setProperty("--ry", `${((x - 0.5) * MAX * 2 * scale).toFixed(2)}deg`);
      active.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      active.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    };

    const root = document.documentElement;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      // Whole-page pointer position (-1..1) drives the headline's slight 3D turn.
      root.style.setProperty("--tx", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
      root.style.setProperty("--ty", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      last = null;
      reset(active);
      active = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      reset(active);
    };
  }, []);

  return null;
}
