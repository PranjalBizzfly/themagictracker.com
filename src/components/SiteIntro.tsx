"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ThemedLogo } from "@/components/ThemedLogo";
import { SITE_CONFIG } from "@/data/site";
import "./site-intro.css";

/* Opening animation, shown once per browser session on the home page.
   A scan frame locks onto the mark, a scan line sweeps, the name rises, then two panels part.
   Safe by design: the overlay is hidden for return visits before first paint (inline script),
   removed for reduced motion, can be skipped (button, Esc, click), and a CSS failsafe hides it even if scripts fail. */

const KEY = "mt-intro-seen";
const EXIT_AT = 3000; // ms before the panels part
const GONE_AT = 3750; // ms until the overlay is removed

const GUARD = `try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-intro","done")}catch(e){}`;

export function SiteIntro() {
  const [phase, setPhase] = useState<"play" | "exit" | "gone">("play");

  const finish = useCallback(() => {
    setPhase((p) => (p === "play" ? "exit" : p));
    try { sessionStorage.setItem(KEY, "1"); } catch { /* storage blocked: it simply plays again next visit */ }
  }, []);

  useEffect(() => {
    const doc = document.documentElement;
    if (doc.getAttribute("data-intro") === "done") {
      /* eslint-disable-next-line react-hooks/set-state-in-effect */
      setPhase("gone");
      return;
    }
    doc.setAttribute("data-intro", "playing"); // locks scroll while it plays
    const t1 = window.setTimeout(finish, EXIT_AT);
    const t2 = window.setTimeout(() => setPhase("gone"), GONE_AT);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t1); window.clearTimeout(t2);
      window.removeEventListener("keydown", onKey);
      doc.setAttribute("data-intro", "done");
    };
  }, [finish]);

  useEffect(() => {
    if (phase !== "exit") return;
    const t = window.setTimeout(() => setPhase("gone"), GONE_AT - EXIT_AT);
    return () => window.clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "gone") document.documentElement.setAttribute("data-intro", "done");
  }, [phase]);

  if (phase === "gone") return null;

  const name = SITE_CONFIG.name;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: GUARD }} />
      <div className="si" data-phase={phase} role="dialog" aria-modal="true" aria-label={`Welcome to ${name}`} onClick={finish}>
        <div className="si-panel si-top" aria-hidden="true" />
        <div className="si-panel si-bot" aria-hidden="true" />
        <div className="si-stage">
          <div className="si-glow" aria-hidden="true" />
          <div className="si-grid" aria-hidden="true" />
          <div className="si-frame" aria-hidden="true">
            <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
            <span className="si-scan" />
            <ThemedLogo alwaysDark alt="" className="si-logo" priority />
          </div>
          <h1 className="si-name" aria-label={name}>
            {name.split("").map((c, i) => (
              <span key={i} aria-hidden="true" style={{ "--i": i } as React.CSSProperties}>{c === " " ? " " : c}</span>
            ))}
          </h1>
          <p className="si-tag">{SITE_CONFIG.tagline}</p>
          <div className="si-bar" aria-hidden="true"><i /></div>
        </div>
        <button type="button" className="si-skip" onClick={(e) => { e.stopPropagation(); finish(); }}>Skip intro</button>
      </div>
    </>
  );
}
