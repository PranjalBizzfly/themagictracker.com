"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemedLogo } from "@/components/ThemedLogo";
import { ChevronDown, Menu, X, Search, ArrowRight } from "lucide-react";
import { NAV_ITEMS, pageName } from "@/data/site";
import { activeMenuId } from "@/data/navigation";
import { SearchModal } from "./SearchModal";
import { ThemeToggle } from "./ThemeToggle";

/* Desktop navigation appears at 2xl (1536px). Below that the hamburger drawer
   is used, because the full nav plus the action cluster does not fit. */
const DESKTOP_QUERY = "(min-width: 1536px)";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]";

const pillBase = `items-center justify-center gap-1.5 rounded-full font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,translate] duration-200 motion-reduce:transition-none ${focusRing}`;

/* Shared pill styles, driven by theme tokens so light and dark stay in step. */
const pillPrimary = `${pillBase} bg-[var(--acc-fill)] text-[var(--acc-fill-fg)] hover:bg-[var(--acc-fill-hover)] hover:shadow-md hover:-translate-y-0.5 motion-reduce:hover:translate-y-0`;

const pillSecondary = `${pillBase} border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] hover:border-[var(--border-strong)] hover:shadow-md hover:-translate-y-0.5 motion-reduce:hover:translate-y-0`;

const navLink = `inline-flex items-center gap-1 px-2 py-2 rounded-full text-[14.5px] font-medium whitespace-nowrap transition-colors motion-reduce:transition-none ${focusRing}`;

/* Hover background comes from the sliding pill, not each link. */
const navIdle = "text-[var(--text-secondary)] hover:text-[var(--text-primary)]";
/* The one menu that holds the page being read. */
const navActive =
  "relative text-[var(--accent-deep)] bg-[var(--accent-soft)] font-semibold after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-[var(--accent)]";

/* Mega menus stay open briefly after the pointer leaves, so diagonal moves
   toward a panel don't close it. */
const CLOSE_DELAY_MS = 140;

const iconButton = `items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] hover:border-[var(--border-strong)] transition-colors motion-reduce:transition-none shrink-0 ${focusRing}`;

export function Header() {
  const pathname = usePathname();
  const activeId = activeMenuId(pathname);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  /* One group open at a time in the drawer, so the menu stays short. */
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const [pill, setPill] = useState<{ left: number; width: number; visible: boolean }>({ left: 0, width: 0, visible: false });
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    // Hysteresis: compact after 48px, expand again only near the very top,
    // so the bar never flickers around a single threshold.
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setCompact((c) => (c ? y > 8 : y > 48));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openNow = useCallback((id: string | null) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(id);
  }, []);

  const closeSoon = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), CLOSE_DELAY_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Click or tap outside the header closes an open menu.
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openMenu]);

  /** Slide the highlight pill under a nav item (hover or keyboard focus). */
  const movePill = (el: HTMLElement | null) => {
    const nav = navRef.current;
    if (!el || !nav) return;
    const a = el.getBoundingClientRect();
    const n = nav.getBoundingClientRect();
    setPill({ left: a.left - n.left, width: a.width, visible: true });
  };
  const pillHandlers = {
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => movePill(e.currentTarget),
    onFocus: (e: React.FocusEvent<HTMLElement>) => movePill(e.currentTarget),
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (!isTyping && e.key === "/") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close the drawer if the viewport grows into desktop layout.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Move focus into the drawer when it opens.
  useEffect(() => {
    if (mobileOpen) closeButtonRef.current?.focus();
  }, [mobileOpen]);

  // Stop the page behind the open drawer from scrolling.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  return (
    <>
      {/* The header keeps a constant 64px footprint: when compact, the bar
          shrinks to 56px and a transparent strip fills the rest, so page
          content never shifts. Only the bar itself takes pointer events. */}
      <header
        ref={headerRef}
        data-site-header=""
        className="pointer-events-none sticky top-0 z-40 w-full"
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
        onMouseLeave={closeSoon}
      >
        <div
          className={`pointer-events-auto border-b border-[var(--border-subtle)] bg-[var(--bg-header)] transition-[box-shadow,backdrop-filter] duration-200 motion-reduce:transition-none ${
            scrolled ? "backdrop-blur-md shadow-[var(--shadow-header)]" : "backdrop-blur-sm"
          }`}
        >
        <div
          className={`container-x flex items-center justify-between gap-2 sm:gap-3 transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            compact ? "h-14" : "h-16"
          }`}
        >
          {/* Brand */}
          <Link
            href="/"
            className={`flex min-h-11 items-center gap-1.5 min-[375px]:gap-2 shrink-0 min-w-0 rounded-lg group whitespace-nowrap ${focusRing}`}
            aria-label="The Magic Tracker Home"
          >
            <ThemedLogo
              alt="The Magic Tracker logo"
              className="h-6 min-[375px]:h-7 w-auto transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              priority
            />
            <span className="font-display text-[15px] min-[375px]:text-base sm:text-lg font-extrabold tracking-tight text-[var(--brand-ink)]">
              The Magic Tracker
            </span>
          </Link>

          {/* Desktop Nav (≥1280px) */}
          <nav
            ref={navRef}
            className="relative hidden 2xl:flex items-center gap-0.5 min-w-0"
            aria-label="Primary navigation"
            onMouseLeave={() => setPill((p) => ({ ...p, visible: false }))}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setPill((p) => ({ ...p, visible: false }));
            }}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 my-auto h-9 rounded-full bg-[var(--bg-muted)] transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                pill.visible ? "opacity-100" : "opacity-0"
              }`}
              style={{ left: pill.left, width: pill.width }}
            />
            <Link
              href="/"
              aria-current={activeId === "home" ? "page" : undefined}
              data-nav-active={activeId === "home" ? "true" : undefined}
              className={`${navLink} ${activeId === "home" ? navActive : navIdle} relative`}
              {...pillHandlers}
              onMouseEnter={(e) => {
                pillHandlers.onMouseEnter(e);
                openNow(null);
              }}
            >
              {pageName("/")}
            </Link>
            {NAV_ITEMS.map((item, index) => {
              const isOpen = openMenu === item.id;
              // Later menus open toward the left so the panel stays on screen.
              const alignRight = index >= NAV_ITEMS.length - 3;
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => openNow(item.id)}
                >
                  <button
                    type="button"
                    onClick={() => openNow(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`mega-${item.id}`}
                    {...pillHandlers}
                    data-nav-active={activeId === item.id ? "true" : undefined}
                    className={`relative ${navLink} ${
                      isOpen || activeId === item.id ? navActive : navIdle
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 motion-reduce:transition-none ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Always mounted so it can animate out; invisible panels
                      are skipped by keyboard and screen readers. */}
                  <div
                    id={`mega-${item.id}`}
                    data-open={isOpen}
                    className={`mega-panel absolute ${alignRight ? "right-0 origin-top-right" : "left-0 origin-top-left"} top-full pt-2 w-[min(620px,calc(100vw-2rem))] z-50 ${
                      isOpen ? "visible" : "invisible pointer-events-none"
                    }`}
                  >
                      <div className="mega-surface bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] rounded-2xl shadow-[var(--shadow-elevated)] p-5 grid grid-cols-2 gap-6">
                        {item.columns.map((col) => (
                          <div key={col.heading} className="flex flex-col">
                            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2.5 px-2">
                              {col.heading}
                            </p>
                            <ul className="space-y-1 flex-1">
                              {col.links.map((link, linkIndex) => (
                                <li
                                  key={link.href}
                                  className="mega-link"
                                  style={{ "--i": linkIndex } as React.CSSProperties}
                                >
                                  <Link
                                    href={link.href}
                                    tabIndex={isOpen ? undefined : -1}
                                    onClick={() => setOpenMenu(null)}
                                    className={`block px-2.5 py-2 rounded-lg hover:bg-[var(--bg-muted)] transition-colors motion-reduce:transition-none group ${focusRing}`}
                                  >
                                    <div data-label="" className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] transition-colors motion-reduce:transition-none">
                                      {link.label}
                                    </div>
                                    {link.desc && (
                                      <div className="text-xs text-[var(--text-muted)] line-clamp-1 mt-0.5">
                                        {link.desc}
                                      </div>
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <Link
                              href={col.hubHref}
                              tabIndex={isOpen ? undefined : -1}
                              onClick={() => setOpenMenu(null)}
                              className={`mt-3 pt-2.5 border-t border-[var(--border-subtle)] px-2 text-xs font-semibold text-[var(--accent-deep)] hover:text-[var(--accent-deep)] inline-flex items-center gap-1 rounded-sm ${focusRing}`}
                            >
                              {col.hubLabel}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        ))}
                      </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 whitespace-nowrap">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search all pages"
              className={`${iconButton} inline-flex size-10 md:size-auto md:h-10 md:gap-2 md:pl-4 md:pr-2 text-[0.92rem] font-semibold md:text-[var(--text-primary)]`}
            >
              <Search className="w-4 h-4 text-[var(--text-primary)]" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden md:inline-flex items-center justify-center h-6 min-w-8 px-2 text-xs font-mono bg-[var(--bg-muted)] border border-[var(--border-subtle)] rounded-md text-[var(--text-muted)]">
                /
              </kbd>
            </button>

            <ThemeToggle className="hidden sm:inline-flex size-10" />

            <Link
              href="/contact"
              className={`hidden 2xl:inline-flex items-center rounded-full px-3 py-2 text-[14.5px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent-deep)] transition-colors motion-reduce:transition-none ${focusRing}`}
            >
              Contact
            </Link>

            <Link href="/login" className={`${pillSecondary} hidden md:inline-flex h-10 px-5 text-[14.5px]`}>
              {pageName("/login")}
            </Link>

            <Link
              href="/contact/contact-sales"
              className={`${pillPrimary} hidden sm:inline-flex h-10 pl-5 pr-1.5 text-[14.5px] group shadow-[0_8px_24px_-8px_var(--accent)]`}
            >
              Talk To Sales
              <span className="grid size-7 place-items-center rounded-full bg-[var(--acc-fill-fg)]/15">
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className={`${iconButton} inline-flex 2xl:hidden size-10 min-[375px]:size-11 rounded-xl`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        </div>

        {/* Mobile / tablet side drawer (<1280px): about 85% wide, never full screen. */}
        {mobileOpen && (
          <>
            <div
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
              className="pointer-events-auto fixed inset-0 z-40 bg-black/50 2xl:hidden animate-fade"
            />
            <div
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="pointer-events-auto animate-drawer-in fixed inset-y-0 right-0 z-50 flex w-[85vw] max-w-[360px] flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl 2xl:hidden"
            >
              <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--border-subtle)] px-4">
                <span className="font-display text-base font-extrabold text-[var(--brand-ink)]">Menu</span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className={`${iconButton} inline-flex size-10 rounded-xl`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav aria-label="Mobile navigation" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-2">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  aria-current={activeId === "home" ? "page" : undefined}
                  className={`flex min-h-9 items-center rounded-lg px-3 font-display text-[15px] font-bold ${activeId === "home" ? navActive : "text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"} ${focusRing}`}
                >
                  {pageName("/")}
                </Link>
                {NAV_ITEMS.map((item) => (
                  <div key={item.id} className="mt-1 border-t border-[var(--border-subtle)] pt-1">
                    <div className="flex items-center gap-1">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={activeId === item.id ? "page" : undefined}
                        className={`flex min-h-9 flex-1 items-center rounded-lg px-3 font-display text-[15px] font-bold ${activeId === item.id ? navActive : "text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"} ${focusRing}`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={openGroup === item.id}
                        aria-controls={`mobile-group-${item.id}`}
                        aria-label={`${openGroup === item.id ? "Hide" : "Show"} ${item.label} pages`}
                        onClick={() => setOpenGroup(openGroup === item.id ? null : item.id)}
                        className={`grid size-9 shrink-0 place-items-center rounded-lg text-[var(--accent-deep)] hover:bg-[var(--bg-muted)] ${focusRing}`}
                      >
                        <ChevronDown aria-hidden="true" className={`size-5 transition-transform motion-reduce:transition-none ${openGroup === item.id ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                    <div id={`mobile-group-${item.id}`} hidden={openGroup !== item.id}>
                    {item.columns
                      .flatMap((c) => c.links)
                      .map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex min-h-8 items-center rounded-lg px-3 text-[15px] text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--accent-deep)] ${focusRing}`}
                        >
                          {link.label}
                        </Link>
                      ))}
                    {item.columns
                      .filter((col) => col.hubHref !== item.href)
                      .map((col) => (
                        <Link
                          key={col.hubHref}
                          href={col.hubHref}
                          onClick={() => setMobileOpen(false)}
                          className={`flex min-h-8 items-center gap-1 rounded-lg px-3 text-[15px] font-semibold text-[var(--accent-deep)] hover:bg-[var(--bg-muted)] ${focusRing}`}
                        >
                          {col.hubLabel}
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                {(["/pricing", "/contact"] as const).map((href) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={activeId === href.slice(1) ? "page" : undefined}
                    className={`mt-2 flex min-h-9 items-center rounded-lg px-3 font-display text-[15px] font-bold ${activeId === href.slice(1) ? navActive : "text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"} ${focusRing}`}
                  >
                    {pageName(href)}
                  </Link>
                ))}
              </nav>
              <div className="shrink-0 space-y-1.5 border-t border-[var(--border-subtle)] p-2.5">
                <div className="flex min-h-10 items-center justify-between rounded-xl bg-[var(--bg-muted)] px-3 sm:hidden">
                  <span className="text-[15px] font-medium text-[var(--text-primary)]">Appearance</span>
                  <ThemeToggle className="inline-flex size-9" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/login" onClick={() => setMobileOpen(false)} className={`${pillSecondary} flex min-h-10 px-3 text-[15px]`}>
                    {pageName("/login")}
                  </Link>
                  <Link href="/signup" onClick={() => setMobileOpen(false)} className={`${pillPrimary} flex min-h-10 px-3 text-[15px]`}>
                    {pageName("/signup")}
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
        {/* Fills the 8px the compact bar gives up, keeping layout stable. */}
        <div
          aria-hidden="true"
          className={`transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${compact ? "h-2" : "h-0"}`}
        />
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
