"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeReducedMotion(cb: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
}

/*
 * One IntersectionObserver shared by every scroll-triggered primitive.
 * `onChange(false)` — the element starts below the viewport and may be hidden.
 * `onChange(true)`  — it has entered; called once, then it is unobserved.
 * Nothing is hidden until this runs, so content stays visible without JavaScript.
 */
type ViewCallback = (entered: boolean) => void;
const viewCallbacks = new Map<Element, ViewCallback>();
let viewObserver: IntersectionObserver | null = null;

function watchOnce(el: Element, onChange: ViewCallback): () => void {
  if (typeof IntersectionObserver === "undefined") return () => {};
  viewObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const callback = viewCallbacks.get(entry.target);
        if (!callback) continue;
        if (entry.isIntersecting) {
          unwatch(entry.target);
          callback(true);
        } else if (entry.boundingClientRect.top >= window.innerHeight) {
          callback(false);
        }
      }
    },
    { rootMargin: "0px 0px -36px 0px" }
  );
  viewCallbacks.set(el, onChange);
  viewObserver.observe(el);
  return () => unwatch(el);
}

function unwatch(el: Element) {
  viewCallbacks.delete(el);
  viewObserver?.unobserve(el);
}

/** `pending` is true only while an element waits below the viewport to animate in. */
function usePendingEntrance(): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    return watchOnce(el, (entered) => setPending(!entered));
  }, [reduced]);

  return [ref, pending && !reduced];
}

/**
 * Entrance animation the first time the element scrolls into view (styles in
 * globals.css). Toggles a data attribute directly, so it never re-renders.
 *   up      – the element fades and rises (default; step `delayMs` by 60 in grids)
 *   group   – direct children follow each other: label, heading, text, actions
 *   stagger – direct children appear one by one (lists and grids)
 *   media   – clip and slight scale, for mockups and diagrams
 * Put `motion-subtle` on an ancestor to tone these down.
 */
export function Reveal({
  children,
  delayMs = 0,
  className,
  variant = "up",
  as = "div",
}: {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
  variant?: "up" | "group" | "stagger" | "media";
  as?: "div" | "ul" | "ol";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const Tag = as as "div";

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.reveal === "shown") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    return watchOnce(el, (entered) => {
      if (!entered) el.dataset.reveal = "hidden";
      else if (el.dataset.reveal) el.dataset.reveal = "shown";
    });
  }, []);

  return (
    <Tag
      ref={ref}
      data-variant={variant}
      className={className}
      style={delayMs ? ({ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}

export function CountUp({
  end,
  prefix = "",
  suffix = "",
  durationMs = 750,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  // The server renders the final value so it reads correctly without JavaScript.
  const [value, setValue] = useState(end);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let rafId = 0;
    const stop = watchOnce(el, (entered) => {
      if (!entered) {
        setValue(0);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - start) / durationMs));
        setValue(Math.round(end * (1 - Math.pow(1 - t, 3))));
        if (t < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    });
    return () => {
      stop();
      cancelAnimationFrame(rafId);
    };
  }, [reduced, end, durationMs]);

  const shown = reduced ? end : value;

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {shown.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function AnimatedProgressBar({
  percent,
  className = "",
}: {
  percent: number;
  className?: string;
}) {
  const [ref, pending] = usePendingEntrance();

  return (
    <div
      ref={ref}
      className={`w-full h-2.5 rounded-full bg-[var(--border-subtle)] dark:bg-[var(--border-subtle)] overflow-hidden ${className}`}
    >
      <div
        className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-700 ease-out"
        style={{ width: pending ? "0%" : `${percent}%` }}
      />
    </div>
  );
}

export function AnimatedDepreciationChart() {
  const reduced = usePrefersReducedMotion();
  const [ref, pending] = usePendingEntrance();

  return (
    <div ref={ref}>
      <svg viewBox="0 0 300 90" className="w-full h-20 overflow-visible" aria-hidden="true">
        <path
          d="M0,10 L50,20 L100,32 L150,45 L200,58 L250,70 L300,80 L300,90 L0,90 Z"
          fill="rgba(17, 173, 165, 0.14)"
          className="transition-opacity duration-700"
          style={{ opacity: pending ? 0 : 1 }}
        />
        <path
          d="M0,10 L50,20 L100,32 L150,45 L200,58 L250,70 L300,80"
          fill="none"
          stroke="#11ada5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="340"
          strokeDashoffset={pending ? "340" : "0"}
          style={{
            transition: reduced ? "none" : "stroke-dashoffset 950ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </svg>
    </div>
  );
}
