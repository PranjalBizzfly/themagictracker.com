"use client";

import React, { useEffect, useRef, useState } from "react";

interface Stop {
  el: HTMLElement;
  label: string;
}

/* On wide screens, a dot per section on the right edge. */
export function HomeProgress() {
  const [stops, setStops] = useState<{ label: string }[]>([]);
  const [active, setActive] = useState(0);
  const found = useRef<Stop[]>([]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section")).filter(
      (el) => !el.parentElement?.closest("section") && el.offsetHeight > 200,
    );
    found.current = sections.map((el, i) => ({
      el,
      label: i === 0 ? "Top" : (el.querySelector("h2")?.textContent ?? "").trim() || `Section ${i + 1}`,
    }));
    setStops(found.current.map((s) => ({ label: s.label })));

    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.4;
      let current = 0;
      found.current.forEach((s, i) => {
        if (s.el.getBoundingClientRect().top <= mid) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const go = (i: number) => {
    const target = found.current[i]?.el;
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 70, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      {stops.length > 1 && (
        <nav aria-label="Home page sections" className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
          <ul className="flex flex-col items-end gap-1">
            {stops.map((s, i) => (
              <li key={`${s.label}-${i}`}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={s.label}
                  aria-current={active === i ? "true" : undefined}
                  className="group flex items-center gap-2 rounded-full py-1.5 pl-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <span className="pointer-events-none max-w-[14rem] translate-x-1 truncate rounded-full bg-[var(--bg-card)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] opacity-0 shadow-[var(--shadow-card-hover)] transition-[opacity,transform] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
                    {s.label}
                  </span>
                  <span
                    className={`block rounded-full transition-all motion-reduce:transition-none ${
                      active === i ? "h-3 w-3 bg-[var(--accent)]" : "h-2 w-2 bg-[var(--border-strong)] group-hover:bg-[var(--accent)]"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
