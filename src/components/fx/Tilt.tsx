"use client";

import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/* Pointer tilt plus a light that follows the pointer. Mouse only, off for reduced motion.
   Sets --rx/--ry/--gx/--gy on the element; the card's own CSS decides how to use them (see .fx-tilt in fx.css). */
export function Tilt({ children, className = "", max = 7, as: Tag = "div", style, ...rest }: { children: ReactNode; className?: string; max?: number; as?: ElementType; style?: CSSProperties; [k: `data-${string}`]: string | undefined }) {
  const ref = useRef<HTMLElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(x * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <Tag {...rest} ref={ref} className={`fx-tilt ${className}`} style={style} onPointerMove={move} onPointerLeave={leave}>
      {children}
      <span className="fx-glow" aria-hidden="true" />
    </Tag>
  );
}

/* Wrap decorative layers (orbs, grids). Moves them a little with the pointer. */
export function Parallax({ children, className = "", depth = 18 }: { children: ReactNode; className?: string; depth?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLElement | null>(null);
  const attach = (el: HTMLDivElement | null) => {
    ref.current = el;
    if (!el || host.current) return;
    const parent = el.closest("section") as HTMLElement | null;
    if (!parent) return;
    host.current = parent;
    parent.addEventListener("pointermove", (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = parent.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `translate3d(${(x * depth).toFixed(1)}px, ${(y * depth).toFixed(1)}px, 0)`;
    });
  };
  return <div ref={attach} className={`fx-par ${className}`} aria-hidden="true">{children}</div>;
}
