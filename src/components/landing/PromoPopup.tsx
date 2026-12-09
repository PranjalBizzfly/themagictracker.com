"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ThemedLogo } from "@/components/ThemedLogo";
import { Mock } from "./Mockups";

// Shown once per browser session, about 0.7 seconds after the page loads.
const KEY = "mt-promo-dismissed";

export function PromoPopup({ onExplore }: { onExplore: () => void }) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (seen) return;
    const t = window.setTimeout(() => { lastFocus.current = document.activeElement as HTMLElement | null; setOpen(true); }, 700);
    return () => window.clearTimeout(t);
  }, []);

  const close = useCallback((then?: () => void) => {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    setClosing(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      setOpen(false); setClosing(false);
      lastFocus.current?.focus?.();
      then?.();
    }, reduced ? 0 : 260);
  }, []);

  // Scroll lock, Escape to close, focus trap.
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const f = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab" || !cardRef.current) return;
      const items = cardRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = prev; document.removeEventListener("keydown", onKey); window.clearTimeout(f); };
  }, [open, close]);

  if (!open) return null;
  return (
    <div className="mt-pop-backdrop" data-closing={closing || undefined} onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={cardRef} role="dialog" aria-modal="true" aria-labelledby="mt-pop-title" aria-describedby="mt-pop-desc" className="mt-pop">
        <button ref={closeRef} type="button" className="mt-pop-close" onClick={() => close()} aria-label="Close and view the page">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        <div className="mt-pop-visual" aria-hidden="true">
          <div className="mt-pop-glow" />
          <div className="mt-pop-shot"><Mock kind="register" /></div>
          <div className="mt-pop-chip mt-pop-chip-a"><b>QR labels</b> · Scan with any phone</div>
          <div className="mt-pop-chip mt-pop-chip-b"><span className="mt-dot" /> Live asset status</div>
        </div>

        <div className="mt-pop-body">
          <div className="mt-pop-brand">
            <ThemedLogo alwaysDark alt="" className="h-7 w-auto" />
            <span>The Magic Tracker</span>
            <em>Asset Tracking</em>
          </div>
          <h2 id="mt-pop-title" className="mt-pop-title">Every asset, <span className="mt-grad">one place</span> and always up to date.</h2>
          <p id="mt-pop-desc" className="mt-pop-desc">
            Track equipment from purchase to write-off, schedule maintenance before it is due and know who has what, with QR labels anyone can scan.
          </p>
          <ul className="mt-pop-points">
            <li>Free Beginner plan</li>
            <li>CSV &amp; Excel import</li>
            <li>Browser QR scanning</li>
          </ul>
          <div className="mt-pop-actions">
            <button type="button" className="mt-btn mt-btn-primary" onClick={() => close(onExplore)}>
              Explore The Magic Tracker
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
            <Link className="mt-btn mt-btn-ghost" href="/signup" onClick={() => { try { sessionStorage.setItem(KEY, "1"); } catch {} }}>Start For Free</Link>
          </div>
          <p className="mt-pop-note">No credit card required · Close to view the full page</p>
        </div>
      </div>
    </div>
  );
}
