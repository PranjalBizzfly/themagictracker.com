"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Section wrapper: eyebrow, heading, intro and alternating surface.
 * Marks itself data-inview once visible; CSS then reveals the heading and staggers `.rc-stagger` children.
 * Nothing is hidden until this has run, so content stays visible if scripts or animation fail.
 */
export function RecognitionSection({ id, eyebrow, title, intro, tone = "plain", children }: { id: string; eyebrow?: string; title: string; intro?: string; tone?: "plain" | "alt"; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.88) return; // already on screen: stay visible
    const frame = requestAnimationFrame(() => setArmed(true));
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);
    return () => { cancelAnimationFrame(frame); io.disconnect(); };
  }, []);

  return (
    <section ref={ref} id={id} className={`rc-section rc-tone-${tone}`} data-armed={armed ? "" : undefined} data-inview={inView ? "" : undefined} aria-labelledby={`${id}-h`}>
      <div className="rc-wrap">
        <header className="rc-section-head">
          {eyebrow && <p className="rc-eyebrow"><span aria-hidden="true" />{eyebrow}</p>}
          <h2 id={`${id}-h`}>{title}</h2>
          {intro && <p className="rc-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
