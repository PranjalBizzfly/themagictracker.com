"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { ThemedLogo } from "@/components/ThemedLogo";
import { SITE_CONFIG } from "@/data/site";

/* Footer used only on the landing page. Every link goes to a section of this page or to a route that exists.
   No social icons: the site has no confirmed social profile links. */

type L = { label: string; href: string };
const COLS: { title: string; links: L[] }[] = [
  { title: "Product", links: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Integrations", href: "#integrations" },
    { label: "Pricing", href: "#pricing" },
  ] },
  { title: "Company", links: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Recognition", href: "/about/awards-and-recognition" },
    { label: "Security", href: "/security" },
  ] },
  { title: "Resources", links: [
    { label: "FAQs", href: "#faq" },
    { label: "Guides", href: "/guides" },
    { label: "Glossary", href: "/glossary" },
    { label: "Android Field App", href: "/get-the-android-field-app" },
  ] },
  { title: "Legal", links: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms Of Service", href: "/terms-of-service" },
    { label: "Cookie Policy", href: "/cookie-and-storage-policy" },
    { label: "Fair Price Guarantee", href: "/pricing/fair-price-guarantee" },
  ] },
];

const toSection = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
  const el = document.getElementById(hash.slice(1));
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", hash);
};

export function LandingFooter() {
  return (
    <footer className="mtf" aria-labelledby="mtf-title">
      <div className="mtf-glow" aria-hidden="true" />
      <div className="mt-wrap mtf-in">
        <div className="mtf-top">
          <div>
            <a href="#top" className="mtf-logo" onClick={(e) => toSection(e, "#top")} aria-label="The Magic Tracker, back to top">
              <ThemedLogo alwaysDark alt="" className="h-8 w-auto" />
              <span>{SITE_CONFIG.name}</span>
            </a>
            <p id="mtf-title" className="mtf-tagline">Asset tracking, maintenance &amp; reporting.</p>
            <p className="mtf-desc">
              Track equipment from purchase to write-off, schedule maintenance before it is due and know who has what, with QR labels anyone can scan.
            </p>
            <div className="mtf-actions">
              <Link className="mt-btn mt-btn-primary" href="/signup">Get Started Free</Link>
              <Link className="mt-btn mt-btn-ghost" href="/login">Sign In</Link>
            </div>
          </div>
          <nav className="mtf-cols" aria-label="Landing page footer">
            {COLS.map((c) => (
              <div key={c.title} className="mtf-col">
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.href.startsWith("#") ? <a href={l.href} onClick={(e) => toSection(e, l.href)}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mtf-bar">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="mtf-bar-links">
            <Link href="/">Main Website</Link>
            <Link href="/integrations">App Integrations</Link>
            <Link href="/sitemap-directory">All Pages</Link>
            <a href="#top" onClick={(e) => toSection(e, "#top")}>Back To Top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
