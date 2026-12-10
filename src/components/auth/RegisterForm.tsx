"use client";

import React, { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Building2, Check, ExternalLink, Hash, Lock, Mail, Sparkles, User, X } from "lucide-react";
import { PRICING_PLANS } from "@/data/site";
import { PhoneField } from "@/components/forms/PhoneField";
import { DEFAULT_COUNTRY, PHONE_DIGITS_ONLY, formatPhone, validatePhone } from "@/lib/phone";
import {
  PASSWORD_RULES,
  passwordStrength,
  validateConfirm,
  validateEmail,
  validateName,
  validateOrganization,
  validatePassword,
  validateShortName,
} from "@/lib/validation";
import { WORKSPACE_URL } from "./config";
import { clientTracking } from "@/lib/salesforge/tracking";
import { AuthCard, AuthInput, CardBadge, FormAlert, GoogleButton, PrimaryButton, accentLink } from "./primitives";

export interface RegisterDetails {
  fullName: string;
  email: string;
  /** International format, e.g. "+91 9876543210". */
  phone: string;
  /** ISO country code of the phone number. */
  country: string;
  /** National number, digits only. */
  phoneNumber: string;
  organization: string;
  shortName: string;
  password: string;
  plan: string;
  cycle: "monthly" | "yearly";
}

export type RegisterResult =
  | { ok: true; message: string; continueUrl?: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

/**
 * Default handler. This site has no account-creation API, so (as before) the
 * validated signup is completed in the workspace app for the chosen plan.
 */
export async function handOffRegistration(d: RegisterDetails): Promise<RegisterResult> {
  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: d.fullName,
        email: d.email,
        country: d.country,
        phone: d.phoneNumber,
        organization: d.organization,
        shortName: d.shortName,
        plan: d.plan,
        cycle: d.cycle,
        tracking: clientTracking(),
      }),
    });
    if (res.status === 400) {
      const data = (await res.json().catch(() => null)) as { errors?: Record<string, string> } | null;
      return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: data?.errors };
    }
  } catch {
    // The workspace app repeats these checks, so a failed pre-check should not block signup.
  }
  return {
    ok: true,
    message: "Your details look good. Finish creating your workspace in the app; it opens in a new tab.",
    continueUrl: `${WORKSPACE_URL}/signup/create-your-organization?plan=${encodeURIComponent(d.plan)}&cycle=${d.cycle}`,
  };
}

type Field = "fullName" | "email" | "phone" | "organization" | "shortName" | "password" | "confirm";
const ORDER: Field[] = ["fullName", "email", "phone", "organization", "shortName", "password", "confirm"];

/** Suggest a short name from the organization name (first letters / word). */
function suggestShortName(org: string) {
  const words = org.trim().split(/\s+/).filter(Boolean);
  const raw = words.length > 1 ? words.map((w) => w[0]).join("") : words[0] ?? "";
  return raw.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 10).toUpperCase();
}

function RegisterFormInner({ onRegister = handOffRegistration }: { onRegister?: (d: RegisterDetails) => Promise<RegisterResult> }) {
  const params = useSearchParams();
  const planParam = (params.get("plan") ?? "").toLowerCase();
  const plan = PRICING_PLANS.find((p) => p.id === planParam) ?? PRICING_PLANS[0];
  const cycle: "monthly" | "yearly" = params.get("cycle") === "yearly" ? "yearly" : "monthly";

  const [values, setValues] = useState<Record<Field, string>>({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    shortName: "",
    password: "",
    confirm: "",
  });
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const submittingRef = useRef(false);
  const [shortTouched, setShortTouched] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<RegisterResult | null>(null);
  const refs = useRef<Partial<Record<Field, HTMLInputElement | null>>>({});

  const check = (field: Field, v = values, countryCode = country): string | undefined => {
    const val = v[field];
    switch (field) {
      case "fullName":
        return validateName(val);
      case "email":
        return validateEmail(val, "Enter your email ID.");
      case "phone":
        return validatePhone(countryCode, val);
      case "organization":
        return validateOrganization(val);
      case "shortName":
        return validateShortName(val);
      case "password":
        return validatePassword(val);
      case "confirm":
        return validateConfirm(val, v.password);
    }
  };

  const ok = (f: Field) => Boolean(touched[f] && !errors[f] && values[f]);
  const shown = (f: Field) => (touched[f] ? errors[f] : undefined);

  /** Re-check fields that depend on `next`, only for fields the user has already visited. */
  const recheck = (next: Record<Field, string>, changed: Field, countryCode = country) => {
    setErrors((prev) => {
      const out = { ...prev };
      out[changed] = check(changed, next, countryCode);
      if (changed === "password" && touched.confirm) out.confirm = check("confirm", next);
      if (changed === "organization" && !shortTouched && touched.shortName) out.shortName = check("shortName", next);
      if (changed === "phone" && !out.phone) out.phone = check("phone", next, countryCode);
      return out;
    });
  };

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const next = { ...values, [field]: raw };
    if (field === "organization" && !shortTouched) next.shortName = suggestShortName(raw);
    if (field === "shortName") setShortTouched(true);
    setValues(next);
    setTouched((p) => ({ ...p, [field]: true }));
    recheck(next, field);
  };

  const blur = (field: Field) => () => {
    setTouched((p) => ({ ...p, [field]: true }));
    setErrors((p) => ({ ...p, [field]: check(field) }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;
    setResult(null);
    const next: Partial<Record<Field, string>> = {};
    for (const f of ORDER) next[f] = check(f);
    setErrors(next);
    setTouched({ fullName: true, email: true, phone: true, organization: true, shortName: true, password: true, confirm: true });
    const firstBad = ORDER.find((f) => next[f]);
    if (firstBad) {
      refs.current[firstBad]?.focus();
      return;
    }
    submittingRef.current = true;
    setSubmitting(true);
    const r = await onRegister({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: formatPhone(country, values.phone),
      country,
      phoneNumber: values.phone,
      organization: values.organization.trim(),
      shortName: values.shortName.trim(),
      password: values.password,
      plan: plan.id,
      cycle,
    });
    if (!r.ok && r.fieldErrors) {
      const fe = r.fieldErrors as Partial<Record<Field, string>>;
      setErrors((p) => ({ ...p, ...fe }));
      const bad = ORDER.find((f) => fe[f]);
      if (bad) refs.current[bad]?.focus();
    }
    setResult(r);
    setSubmitting(false);
    submittingRef.current = false;
  };

  const pw = values.password;
  const strength = passwordStrength(pw);
  const isFree = plan.monthlyLabel === "Free";

  return (
    <AuthCard
      badge={<CardBadge icon={<Sparkles />}>Create Account</CardBadge>}
      title="Create Your Account"
      subtitle={
        isFree ? (
          <>Get started with The Magic Tracker for free.</>
        ) : (
          <>
            You&apos;re signing up for the {plan.name} plan, billed {cycle}.
          </>
        )
      }
    >
      <div className="-mt-2 mb-5 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-section)] px-3.5 py-2.5 text-xs">
        <span className="text-[var(--text-secondary)]">
          Plan: <span className="font-semibold text-[var(--text-primary)]">{plan.name}</span>
          <span className="text-[var(--text-muted)]"> · {isFree ? "Free forever" : cycle === "yearly" ? "Yearly" : "Monthly"}</span>
        </span>
        <Link
          href={`/signup?plan=${plan.id}&cycle=${cycle}`}
          className={accentLink}
        >
          Change
        </Link>
      </div>

      <form noValidate onSubmit={onSubmit} className="space-y-4">
        <AuthInput
          inputRef={(el) => {
            refs.current.fullName = el;
          }}
          label="Full Name"
          name="name"
          required
          icon={User}
          counter
          maxLength={100}
          autoComplete="name"
          placeholder="Enter your full name"
          value={values.fullName}
          onChange={set("fullName")}
          onBlur={blur("fullName")}
          error={shown("fullName")}
          valid={ok("fullName")}
        />
        <AuthInput
          inputRef={(el) => {
            refs.current.email = el;
          }}
          label="Email ID"
          name="email"
          type="email"
          required
          icon={Mail}
          autoComplete="email"
          placeholder="Enter your email ID"
          value={values.email}
          onChange={set("email")}
          onBlur={blur("email")}
          error={shown("email")}
          valid={ok("email")}
        />
        <PhoneField
          id="register-phone"
          label="Phone Number"
          country={country}
          value={values.phone}
          inputRef={(el) => {
            refs.current.phone = el;
          }}
          onCountryChange={(c) => {
            setCountry(c);
            if (touched.phone) setErrors((p) => ({ ...p, phone: validatePhone(c, values.phone) }));
          }}
          onValueChange={(v, rejected) => {
            setValues((p) => ({ ...p, phone: v }));
            setTouched((p) => ({ ...p, phone: true }));
            setErrors((p) => ({ ...p, phone: rejected ? PHONE_DIGITS_ONLY : validatePhone(country, v) }));
          }}
          onBlur={() => blur("phone")()}
          error={shown("phone")}
        />
        <AuthInput
          inputRef={(el) => {
            refs.current.organization = el;
          }}
          label="Organization Name"
          name="organization"
          required
          icon={Building2}
          counter
          maxLength={256}
          autoComplete="organization"
          placeholder="Enter your company name"
          value={values.organization}
          onChange={set("organization")}
          onBlur={blur("organization")}
          error={shown("organization")}
          valid={ok("organization")}
        />
        <AuthInput
          inputRef={(el) => {
            refs.current.shortName = el;
          }}
          label="Organization Short Name"
          name="shortName"
          required
          icon={Hash}
          counter
          maxLength={10}
          autoComplete="off"
          spellCheck={false}
          placeholder="e.g. ACME"
          value={values.shortName}
          onChange={set("shortName")}
          onBlur={blur("shortName")}
          error={shown("shortName")}
          valid={ok("shortName")}
          hint="2-10 letters, numbers or hyphens. Suggested from your organization name."
        />
        <AuthInput
          inputRef={(el) => {
            refs.current.password = el;
          }}
          label="Password"
          name="new-password"
          required
          password
          icon={Lock}
          counter
          maxLength={64}
          autoComplete="new-password"
          placeholder="Create a strong password"
          value={pw}
          onChange={set("password")}
          onBlur={blur("password")}
          error={shown("password")}
          valid={ok("password")}
          hint="At least 8 characters with uppercase, lowercase, number, and special character."
        />
        {/* Live strength meter + rule checklist */}
        {pw && (
          <div className="-mt-1" role="status" aria-live="polite">
            <div className="flex gap-1" aria-hidden="true">
              {[1, 2, 3, 4].map((n) => (
                <span
                  key={n}
                  className={`h-1.5 flex-1 rounded-full transition-colors motion-reduce:transition-none ${
                    n <= strength.score
                      ? strength.score <= 1
                        ? "bg-red-500"
                        : strength.score === 2
                        ? "bg-amber-500"
                        : "bg-[var(--accent)]"
                      : "bg-[var(--border-subtle)]"
                  }`}
                />
              ))}
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Password strength: <span className="font-semibold text-[var(--text-secondary)]">{strength.label}</span>
            </p>
          </div>
        )}
        <ul className="-mt-1 grid grid-cols-2 gap-x-3 gap-y-1 sm:grid-cols-3" aria-label="Password requirements">
          {PASSWORD_RULES.map((rule) => {
            const met = rule.test(pw);
            return (
              <li
                key={rule.id}
                className={`flex items-center gap-1.5 text-xs transition-colors motion-reduce:transition-none ${
                  met ? "text-[var(--accent-deep)]" : "text-[var(--text-muted)]"
                }`}
              >
                {met ? <Check className="size-3" aria-hidden="true" /> : <X className="size-3" aria-hidden="true" />}
                {rule.label}
                <span className="sr-only">{met ? " (met)" : " (not met)"}</span>
              </li>
            );
          })}
        </ul>
        <AuthInput
          inputRef={(el) => {
            refs.current.confirm = el;
          }}
          label="Confirm Password"
          name="confirm-password"
          required
          password
          icon={Lock}
          counter
          maxLength={64}
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={values.confirm}
          onChange={set("confirm")}
          onBlur={blur("confirm")}
          error={shown("confirm")}
          valid={ok("confirm")}
        />

        <p className="pt-1 text-xs leading-relaxed text-[var(--text-muted)]">
          By creating an account, you agree to our{" "}
          <Link href="/terms-of-service" className={accentLink}>
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className={accentLink}>
            Privacy Policy
          </Link>
          .
        </p>

        {result && (
          <FormAlert tone={result.ok ? "success" : "error"}>
            {result.message}
            {result.ok && result.continueUrl && (
              <a
                href={result.continueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2 flex w-fit items-center gap-1 ${accentLink}`}
              >
                Continue To Workspace Setup
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </FormAlert>
        )}

        <PrimaryButton type="submit" loading={submitting} loadingText="Checking Details…">
          Create Account
        </PrimaryButton>
      </form>

      <GoogleButton />

      <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
        Already have an account?{" "}
        <Link href="/login" className={accentLink}>
          Sign in →
        </Link>
      </p>
    </AuthCard>
  );
}

export function RegisterForm(props: { onRegister?: (d: RegisterDetails) => Promise<RegisterResult> }) {
  return (
    <Suspense fallback={<div className="h-[640px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]" />}>
      <RegisterFormInner {...props} />
    </Suspense>
  );
}
