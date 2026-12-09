"use client";

import React, { useId, useState } from "react";
import { ThemedLogo } from "@/components/ThemedLogo";
import Link from "next/link";
import { AlertCircle, Check, Eye, EyeOff, Loader2, type LucideIcon } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

/* Shared building blocks for the auth pages, built on the site's design
   tokens (globals.css) so light and dark themes follow the rest of the site. */

export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]";

/** Text link in the accent colour. */
export const accentLink = `tap rounded font-semibold text-[var(--accent-deep)] underline-offset-2 link-underline ${focusRing}`;

/** The site logo, with the same asset, size and wordmark as the main header. */
export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${SITE_CONFIG.name} Home`}
      className={`group flex min-h-11 w-fit items-center gap-1.5 min-[375px]:gap-2 shrink-0 whitespace-nowrap rounded-lg ${focusRing} ${className}`}
    >
      <ThemedLogo
        alt={`${SITE_CONFIG.name} logo`}
        priority
        className="h-6 min-[375px]:h-7 w-auto transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <span className="font-display text-[15px] min-[375px]:text-base sm:text-lg font-extrabold tracking-tight text-[var(--brand-ink)]">
        {SITE_CONFIG.name}
      </span>
    </Link>
  );
}

/** Small accent pill above a card heading (matches the site's eyebrow pills). */
export function CardBadge({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-deep)]">
      <span aria-hidden="true" className="inline-flex [&>svg]:size-3.5">
        {icon}
      </span>
      {children}
    </span>
  );
}

/** The elevated form card with badge, heading and subtext. */
export function AuthCard({
  badge,
  title,
  subtitle,
  children,
}: {
  badge: React.ReactNode;
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="auth-card-in relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-elevated)] sm:p-8">
      {/* Brand hairline along the top edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--accent),var(--brand-blue),transparent)] opacity-70"
      />
      {badge}
      <h1 className="font-display mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[28px]">
        {title}
      </h1>
      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{subtitle}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

interface AuthInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  icon?: LucideIcon;
  error?: string;
  /** Shows the theme-coloured success state (valid, touched field). */
  valid?: boolean;
  /** Helper text under the field (replaced by the error when there is one). */
  hint?: React.ReactNode;
  /** Shows a live "n/max" counter; requires maxLength. */
  counter?: boolean;
  /** Renders an Eye/EyeOff toggle and switches type between password/text. */
  password?: boolean;
  /** Extra node aligned right on the label row (e.g. a link). */
  labelAside?: React.ReactNode;
  inputRef?: React.Ref<HTMLInputElement>;
}

/** Labelled input with optional icon, counter, password toggle and inline error. */
export function AuthInput({
  label,
  icon: Icon,
  error,
  valid,
  hint,
  counter,
  password,
  labelAside,
  inputRef,
  id,
  required,
  maxLength,
  value,
  className = "",
  ...rest
}: AuthInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const [visible, setVisible] = useState(false);
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const length = typeof value === "string" ? value.length : 0;
  const describedBy = [error ? errorId : null, hint && !error ? hintId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label htmlFor={inputId} className="text-[13px] font-semibold text-[var(--text-primary)]">
          {label}
          {required && (
            <span className="ml-0.5 text-red-600 dark:text-red-400" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {counter && maxLength ? (
          <span
            className={`font-mono text-[11px] tabular-nums ${
              length >= maxLength ? "text-amber-700 dark:text-amber-300" : "text-[var(--text-muted)]"
            }`}
            aria-hidden="true"
          >
            {length}/{maxLength}
          </span>
        ) : (
          labelAside
        )}
      </div>
      <div className="group/input relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className={`pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 transition-colors motion-reduce:transition-none ${
              error
                ? "text-red-500 dark:text-red-400"
                : "text-[var(--text-muted)] group-focus-within/input:text-[var(--accent-deep)]"
            }`}
          />
        )}
        <input
          ref={inputRef}
          id={inputId}
          required={required}
          maxLength={maxLength}
          value={value}
          aria-invalid={error ? true : undefined}
          data-valid={valid && !error ? true : undefined}
          aria-describedby={describedBy}
          {...rest}
          type={password ? (visible ? "text" : "password") : rest.type}
          className={`auth-input w-full rounded-xl border bg-[var(--bg-input)] py-2.5 text-[15px] text-[var(--text-primary)] shadow-[var(--shadow-card)] placeholder:text-[var(--text-muted)] transition-[border-color,box-shadow] duration-200 hover:border-[var(--border-strong)] focus:outline-none focus:ring-4 motion-reduce:transition-none ${
            Icon ? "pl-10" : "pl-3.5"
          } ${password ? (valid ? "pr-[4.5rem]" : "pr-11") : valid ? "pr-9" : "pr-3.5"} ${
            error
              ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/15 dark:border-red-400/70"
              : valid
              ? "border-[var(--accent)]/60 focus:border-[var(--accent)] focus:ring-[var(--accent)]/15"
              : "border-[var(--border-subtle)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/15"
          }`}
        />
        {valid && !error && (
          <Check
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-[var(--accent-deep)] ${password ? "right-11" : "right-3.5"}`}
          />
        )}
        {password && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            aria-pressed={visible}
            aria-controls={inputId}
            className={`absolute right-1.5 top-1/2 grid size-8 pointer-coarse:size-10 -translate-y-1/2 place-items-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] motion-reduce:transition-none ${focusRing}`}
          >
            {visible ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
          </button>
        )}
      </div>
      {error ? (
        <p id={errorId} className="animate-swap mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
          <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <div id={hintId} className="mt-1.5 text-xs text-[var(--text-muted)]">
          {hint}
        </div>
      ) : null}
    </div>
  );
}

/** Full-width primary submit button (site .btn-primary) with a loading state. */
export function PrimaryButton({
  loading,
  loadingText,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean; loadingText?: string }) {
  return (
    <button
      {...rest}
      disabled={loading || rest.disabled}
      aria-busy={loading || undefined}
      className={`btn-primary btn-shine group w-full py-3 disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:hover:translate-y-0 ${focusRing}`}
    >
      {loading ? (
        <>
          <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}

/** Full-width secondary action (site .btn-secondary), as a link. */
export function SecondaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`btn-secondary w-full motion-reduce:hover:translate-y-0 ${focusRing}`}>
      {children}
    </Link>
  );
}

/** Google is only offered when an OAuth start URL is configured. */
export const GOOGLE_AUTH_URL = process.env.NEXT_PUBLIC_GOOGLE_AUTH_URL ?? "";

/** "OR" divider + "Continue with Google". Renders nothing unless configured. */
export function GoogleButton({ href = GOOGLE_AUTH_URL }: { href?: string }) {
  if (!href) return null;
  return (
    <>
      <div className="my-5 flex items-center gap-3" role="separator" aria-label="or">
        <span className="h-px flex-1 bg-[var(--border-subtle)]" />
        <span className="text-[11px] font-medium tracking-wider text-[var(--text-muted)]">OR</span>
        <span className="h-px flex-1 bg-[var(--border-subtle)]" />
      </div>
      <a href={href} className={`btn-secondary w-full motion-reduce:hover:translate-y-0 ${focusRing}`}>
        <svg viewBox="0 0 48 48" className="size-4" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
          <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
        </svg>
        Continue With Google
      </a>
    </>
  );
}

/** Inline alert for form-level errors and status. */
export function FormAlert({ tone, children }: { tone: "error" | "success"; children: React.ReactNode }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`animate-swap rounded-xl border px-3.5 py-3 text-[13px] leading-relaxed ${
        tone === "error"
          ? "border-red-500/25 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-200"
          : "border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--text-primary)]"
      }`}
    >
      {children}
    </div>
  );
}
