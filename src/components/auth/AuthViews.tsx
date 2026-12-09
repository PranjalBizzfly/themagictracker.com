import React from "react";
import { ArrowLeft, ArrowRight, Check, LogOut, QrCode, Wrench, ClipboardList } from "lucide-react";
import { AuthShell } from "./AuthShell";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import { AuthCard, CardBadge, SecondaryLink } from "./primitives";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

/* Page compositions for /login, /register and /signed-out. Copy uses only
   capabilities the product already describes elsewhere on the site. */

const LOGIN_FEATURES = [
  { Icon: ClipboardList, title: "Asset Register", subs: ["Status tracking", "Allocations", "Check-in"] },
  { Icon: QrCode, title: "QR Labels", subs: ["Print in batches", "Scan with any phone", "Field audits"] },
  { Icon: Wrench, title: "Maintenance & Reports", subs: ["Schedules", "Depreciation", "Scheduled reports"] },
];

export function LoginView() {
  return (
    <AuthShell
      badge="Asset Tracking Platform"
      headline="Every asset your organization owns,"
      highlight="in one place."
      subtitle="Your workspace keeps the register, QR labels, maintenance and audits together. Sign in to pick up where your team left off."
      features={
        <ul className="space-y-4">
          {LOGIN_FEATURES.map(({ Icon, title, subs }) => (
            <li key={title} className="flex items-center gap-3.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-deep)] shadow-[var(--shadow-card)]">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-[var(--text-primary)]">{title}</span>
                <span className="block text-xs text-[var(--text-muted)]">{subs.join(" · ")}</span>
              </span>
            </li>
          ))}
        </ul>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}

const REGISTER_BENEFITS = [
  "Free Beginner plan, no credit card",
  "Import from CSV or Excel",
  "Role-based access for every team",
  "Activity history from day one",
];

export function RegisterView() {
  return (
    <AuthShell
      badge="Start Your Workspace"
      headline="Set up your workspace"
      highlight="the same day."
      subtitle="Create your organization, import your existing spreadsheet and print QR labels in one sitting. Upgrade only when you need more."
      features={
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {REGISTER_BENEFITS.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
              <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                <Check className="size-3" aria-hidden="true" />
              </span>
              {b}
            </li>
          ))}
        </ul>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}

export function SignedOutView() {
  return (
    <AuthShell
      badge="Session Ended"
      headline="See you"
      highlight="next time."
      subtitle="Your assets, schedules and audit history stay safe in your workspace until you're back."
    >
      <AuthCard
        badge={<CardBadge icon={<LogOut />}>Session ended</CardBadge>}
        title="You've Been Signed Out"
        subtitle={`Your session has been securely closed. Thanks for using ${SITE_CONFIG.name}.`}
      >
        <div className="space-y-3">
          <Link
            href="/login"
            className="btn-primary btn-shine group w-full py-3 motion-reduce:hover:translate-y-0 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-card)]"
          >
            Sign Back In
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
          </Link>
          <SecondaryLink href="/">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Return to Website
          </SecondaryLink>
        </div>
      </AuthCard>
    </AuthShell>
  );
}
