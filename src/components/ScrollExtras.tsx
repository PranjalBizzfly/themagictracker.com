"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowDown, ArrowUp } from "lucide-react";
import { usePrefersReducedMotion } from "./MotionPrimitives";

/** Distance from the bottom that counts as being there (covers sub-pixel zoom). */
const EDGE = 4;
/** The arrow turns up past UP_AT of the page and back down below DOWN_AT. */
const UP_AT = 0.5;
const DOWN_AT = 0.45;

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]";

function maxScroll() {
  const root = document.documentElement;
  return root.scrollHeight - root.clientHeight;
}

/**
 * Site-wide scroll helpers, mounted once in the layout: a reading-progress bar
 * and a single scroll button with a progress ring. In the upper part of a page
 * it points down and goes to the very bottom; further down it points up and
 * goes to the very top.
 */
export function ScrollExtras() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [up, setUp] = useState(false);
  const [scrollable, setScrollable] = useState(false);
  /** Set while heading to the bottom, so a page that grows is followed to its new end. */
  const seeking = useRef<number | null>(null);
  const reducedRef = useRef(reduced);

  // Scroll position and page height → progress, direction and visibility.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = maxScroll();
      const y = window.scrollY;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      setProgress(ratio);
      setScrollable(max > EDGE);
      setUp((was) => (was ? ratio > DOWN_AT : ratio >= UP_AT));
      if (seeking.current !== null) {
        if (max !== seeking.current) {
          seeking.current = max;
          window.scrollTo({ top: max, behavior: reducedRef.current ? "auto" : "smooth" });
        } else if (y >= max - EDGE) {
          seeking.current = null;
        }
      }
    };
    // Any input from the visitor takes over from an in-progress scroll.
    const cancel = () => {
      seeking.current = null;
    };
    const inputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    inputs.forEach((type) => window.addEventListener(type, cancel, { passive: true }));
    cancel();
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Images, accordions and live pricing change the page height without scrolling.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      inputs.forEach((type) => window.removeEventListener(type, cancel));
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  const onClick = () => {
    const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
    if (up) {
      seeking.current = null;
      window.scrollTo({ top: 0, behavior });
    } else {
      seeking.current = maxScroll();
      window.scrollTo({ top: seeking.current, behavior });
    }
  };

  const label = up ? "Back to top" : "Scroll to bottom";
  const ring = 2 * Math.PI * 20;

  return (
    <>
      {/* Reading progress */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[45] h-[3px] origin-left bg-gradient-to-r from-[var(--brand-blue)] via-[var(--accent)] to-[var(--accent)]"
        style={{ transform: `scaleX(${progress})` }}
      />

      <div
        // Sits above the floating "Ask Me" chat launcher (bottom-right) so the two never overlap.
        className={`fixed bottom-[8.25rem] right-4 z-30 md:bottom-[5.5rem] md:right-6 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scrollable ? "opacity-100 translate-y-0" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        // Hidden controls must not be reachable by keyboard.
        inert={!scrollable}
      >
        <button
          type="button"
          onClick={onClick}
          aria-label={label}
          title={label}
          className={`group relative inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]/95 text-[var(--text-primary)] shadow-[var(--shadow-elevated)] backdrop-blur transition-[border-color,translate] hover:border-[var(--accent)] motion-reduce:transition-none ${
            up ? "hover:-translate-y-0.5" : "hover:translate-y-0.5"
          } motion-reduce:hover:translate-y-0 ${focusRing}`}
        >
          <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90">
            <circle cx="24" cy="24" r="20" fill="none" stroke="var(--border-subtle)" strokeWidth="2.5" />
            <circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={ring}
              strokeDashoffset={ring * (1 - progress)}
            />
          </svg>
          <span className="relative size-4">
            <ArrowDown
              aria-hidden="true"
              className={`absolute inset-0 size-4 transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
                up ? "-translate-y-1 opacity-0" : "opacity-100"
              }`}
            />
            <ArrowUp
              aria-hidden="true"
              className={`absolute inset-0 size-4 transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
                up ? "opacity-100" : "translate-y-1 opacity-0"
              }`}
            />
          </span>
        </button>
      </div>
    </>
  );
}
