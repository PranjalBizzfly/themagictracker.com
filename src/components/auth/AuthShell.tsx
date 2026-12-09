import React from "react";
import Link from "next/link";
import { ArrowLeft, History, ShieldCheck, Users } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AuthScene3D } from "./AuthScene3D";
import { BrandLogo, focusRing } from "./primitives";

interface AuthShellProps {
  /** Eyebrow text on the brand panel. */
  badge: string;
  headline: string;
  /** Ending phrase of the headline, shown in the brand gradient. */
  highlight: string;
  subtitle: React.ReactNode;
  /** Page-specific list under the subtitle (hidden on small screens). */
  features?: React.ReactNode;
  children: React.ReactNode;
}

const TRUST = [
  { Icon: Users, label: "Role-Based Access" },
  { Icon: History, label: "Audit-Logged" },
  { Icon: ShieldCheck, label: "Secure By Design" },
];

/**
 * Split auth layout on the site's design tokens: a sticky brand panel
 * (soft section background, grid, glows, 3D scene) and the form canvas.
 * Shared by /login, /register and /signed-out; follows the light/dark theme.
 */
export function AuthShell({ badge, headline, highlight, subtitle, features, children }: AuthShellProps) {
  return (
    <div
      data-auth-shell=""
      className="grid min-h-dvh grid-cols-1 bg-[var(--bg-main)] text-[var(--text-primary)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
    >
      {/* Brand panel */}
      <aside
        data-auth-brand=""
        className="relative isolate flex flex-col justify-between gap-8 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-section)] p-6 sm:p-8 lg:sticky lg:top-0 lg:h-dvh lg:border-b-0 lg:border-r lg:p-12"
      >
        {/* Grid + brand glows (same language as the site's section bands) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(rgba(10,29,60,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(10,29,60,0.045)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] dark:bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]"
        />
        <div aria-hidden="true" className="aurora -z-20" />
        <div className="hidden lg:contents">
          <AuthScene3D />
        </div>

        <BrandLogo />

        <div className="space-y-5">
          <span className="eyebrow-pill auth-rise w-fit text-[12px] uppercase tracking-wider">
            <span className="eyebrow-dot" aria-hidden="true" />
            {badge}
          </span>
          <p
            className="font-display auth-rise max-w-lg text-3xl font-bold leading-[1.12] tracking-tight text-[var(--text-primary)] lg:text-[42px]"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {headline} <span className="text-gradient">{highlight}</span>
          </p>
          <p
            className="auth-rise max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {subtitle}
          </p>
          {features && (
            <div className="auth-rise hidden pt-2 sm:block" style={{ "--i": 3 } as React.CSSProperties}>
              {features}
            </div>
          )}
        </div>

        <ul className="hidden flex-wrap gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs font-medium text-[var(--text-muted)] sm:flex">
          {TRUST.map(({ Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-1.5">
              <Icon className="size-3.5 text-[var(--accent-deep)]" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </aside>

      {/* Form canvas */}
      <main className="relative flex min-h-dvh flex-col px-5 py-5 sm:px-8 lg:py-8">
        <div className="flex items-center justify-end gap-2">
          <ThemeToggle className="inline-flex size-9" />
          <Link
            href="/"
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 text-[13px] font-semibold text-[var(--text-primary)] transition-[background-color,border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-muted)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back To Website
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-[460px] flex-1 flex-col justify-center py-8 lg:py-10">{children}</div>

        <p className="text-center text-xs text-[var(--text-muted)]">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>
      </main>
    </div>
  );
}
