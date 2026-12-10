"use client";

import React, { useEffect, useRef, useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { fetchLivePlans, type LivePlan } from "@/lib/api";
import { formatMoney } from "@/lib/currency";
import { PhoneField } from "@/components/forms/PhoneField";
import { DEFAULT_COUNTRY, PHONE_DIGITS_ONLY, validatePhone } from "@/lib/phone";
import {
  validateConfirm,
  validateEmail,
  validateName,
  validateOrganization,
  validatePassword,
  validateShortName,
} from "@/lib/validation";
import { useCurrency } from "./CurrencyProvider";
import { clientTracking } from "@/lib/salesforge/tracking";
import {
  ArrowRight,
  KeyRound,
  Mail,
  Lock,
  AlertCircle,
  ExternalLink,
  Eye,
  EyeOff,
  Sparkles,
  Loader2,
} from "lucide-react";

type AuthMode = "login" | "another-way" | "forgot-password" | "signup-create";

const CURRENCIES = [
  { code: "USD", label: "USD: US Dollar ($)", rate: 1, symbol: "$" },
  { code: "EUR", label: "EUR: Euro (€)", rate: 0.92, symbol: "€" },
  { code: "GBP", label: "GBP: British Pound (£)", rate: 0.79, symbol: "£" },
  { code: "INR", label: "INR: Indian Rupee (₹)", rate: 83.5, symbol: "₹" },
  { code: "AED", label: "AED: UAE Dirham", rate: 3.67, symbol: "AED " },
  { code: "CAD", label: "CAD: Canadian Dollar", rate: 1.36, symbol: "CA$" },
  { code: "AUD", label: "AUD: Australian Dollar", rate: 1.53, symbol: "A$" },
  { code: "SGD", label: "SGD: Singapore Dollar", rate: 1.34, symbol: "S$" },
  { code: "SAR", label: "SAR: Saudi Riyal", rate: 3.75, symbol: "SAR " },
  { code: "QAR", label: "QAR: Qatari Riyal", rate: 3.64, symbol: "QAR " },
  { code: "BHD", label: "BHD: Bahraini Dinar", rate: 0.376, symbol: "BHD " },
  { code: "OMR", label: "OMR: Omani Rial", rate: 0.385, symbol: "OMR " },
  { code: "KWD", label: "KWD: Kuwaiti Dinar", rate: 0.307, symbol: "KWD " },
  { code: "JPY", label: "JPY: Japanese Yen (¥)", rate: 149.5, symbol: "¥" },
  { code: "VND", label: "VND: Vietnamese Dong", rate: 24500, symbol: "₫" },
] as const;

type CurrencyCode = (typeof CURRENCIES)[number]["code"];

const COUNTRIES: { code: string; flag: string; name: string; dial: string; currency: CurrencyCode }[] = [
  { code: "GB", flag: "🇬🇧", name: "United Kingdom", dial: "+44", currency: "GBP" },
  { code: "US", flag: "🇺🇸", name: "United States", dial: "+1", currency: "USD" },
  { code: "AE", flag: "🇦🇪", name: "United Arab Emirates", dial: "+971", currency: "AED" },
  { code: "IN", flag: "🇮🇳", name: "India", dial: "+91", currency: "INR" },
  { code: "SA", flag: "🇸🇦", name: "Saudi Arabia", dial: "+966", currency: "SAR" },
  { code: "QA", flag: "🇶🇦", name: "Qatar", dial: "+974", currency: "QAR" },
  { code: "BH", flag: "🇧🇭", name: "Bahrain", dial: "+973", currency: "BHD" },
  { code: "OM", flag: "🇴🇲", name: "Oman", dial: "+968", currency: "OMR" },
  { code: "KW", flag: "🇰🇼", name: "Kuwait", dial: "+965", currency: "KWD" },
  { code: "DE", flag: "🇩🇪", name: "Germany", dial: "+49", currency: "EUR" },
  { code: "FR", flag: "🇫🇷", name: "France", dial: "+33", currency: "EUR" },
  { code: "NL", flag: "🇳🇱", name: "Netherlands", dial: "+31", currency: "EUR" },
  { code: "CA", flag: "🇨🇦", name: "Canada", dial: "+1", currency: "CAD" },
  { code: "AU", flag: "🇦🇺", name: "Australia", dial: "+61", currency: "AUD" },
  { code: "SG", flag: "🇸🇬", name: "Singapore", dial: "+65", currency: "SGD" },
  { code: "JP", flag: "🇯🇵", name: "Japan", dial: "+81", currency: "JPY" },
  { code: "VN", flag: "🇻🇳", name: "Vietnam", dial: "+84", currency: "VND" },
];

const BASE_USD_MONTHLY: Record<string, number> = {
  beginner: 0,
  pro: 29.99,
  premium: 79.99,
};

function generateStrongPassword(): string {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghjkmnpqrstuvwxyz";
  const digits = "23456789";
  const symbols = "@#$%&*!";
  const all = upper + lower + digits + symbols;
  const pick = (pool: string) => pool[Math.floor(Math.random() * pool.length)];
  const chars = [pick(upper), pick(lower), pick(digits), pick(symbols)];
  for (let i = 0; i < 12; i++) chars.push(pick(all));
  return chars.sort(() => Math.random() - 0.5).join("");
}

function AuthExperienceInner({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedPlanParam = (searchParams.get("plan") || "pro").toLowerCase();
  const selectedCycleParam = searchParams.get("cycle") === "yearly" ? "yearly" : "monthly";
  const planDisplay =
    selectedPlanParam.charAt(0).toUpperCase() + selectedPlanParam.slice(1);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Create org fields
  const [orgName, setOrgName] = useState("");
  const [orgShortName, setOrgShortName] = useState("");
  const [industry, setIndustry] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [phoneCountry, setPhoneCountry] = useState(DEFAULT_COUNTRY);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [adminName, setAdminName] = useState("");
  const [adminPhone, setAdminPhone] = useState("");
  const [suggestedPwd, setSuggestedPwd] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loginStatus, setLoginStatus] = useState<string | null>(null);
  const [candidates, setCandidates] = useState<
    { userId: string; organizationId?: string; role?: string; matched?: boolean }[]
  >([]);

  const liveUrl =
    mode === "login"
      ? "https://themagictracker.com/login"
      : mode === "another-way"
      ? "https://themagictracker.com/login/sign-in-another-way"
      : mode === "forgot-password"
      ? "https://themagictracker.com/forgot-password"
      : `https://themagictracker.com/signup/create-your-organization?plan=${encodeURIComponent(
          selectedPlanParam
        )}&cycle=${selectedCycleParam}`;

  // Live plan price for the chosen plan and cycle (billing is in USD).
  const region = useCurrency();
  const [livePlan, setLivePlan] = useState<LivePlan | null>(null);
  useEffect(() => {
    if (mode !== "signup-create") return;
    let active = true;
    fetchLivePlans().then((plans) => {
      if (!active || !plans) return;
      setLivePlan(plans.find((p) => p.name?.toLowerCase() === selectedPlanParam) ?? null);
    });
    return () => {
      active = false;
    };
  }, [mode, selectedPlanParam]);

  // Prefill country/currency from the visitor's saved region choice, once,
  // unless they have already picked a country in this form.
  const prefilled = useRef(false);
  useEffect(() => {
    if (mode !== "signup-create" || prefilled.current || !region.hasSavedChoice) return;
    prefilled.current = true;
    const found = COUNTRIES.find((c) => c.code === region.country);
    if (!found || countryCode) return;
    /* eslint-disable react-hooks/set-state-in-effect -- one-time prefill from saved preference */
    setCountryCode(found.code);
    setCurrency(found.currency);
    setPhoneCountry(found.code);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [mode, region.hasSavedChoice, region.country, countryCode]);

  const cycleUnit = selectedCycleParam === "yearly" ? "year" : "month";
  const billingUsd: number | null = livePlan
    ? Number(selectedCycleParam === "yearly" ? livePlan.price_yearly : livePlan.price_monthly)
    : selectedCycleParam === "monthly"
    ? BASE_USD_MONTHLY[selectedPlanParam] ?? null
    : selectedPlanParam === "beginner"
    ? 0
    : null;
  const activeCurrencyObj = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];
  const rate = region.rates.rates[currency] ?? activeCurrencyObj.rate;
  const billingText =
    billingUsd === null ? null : billingUsd === 0 ? "Free" : `${formatMoney(billingUsd, "USD", { exact: true })} / ${cycleUnit}`;
  const estAmount =
    billingUsd === null
      ? "Live plan pricing couldn't be loaded."
      : billingUsd === 0
      ? "Free plan · no charge"
      : currency === "USD"
      ? `Plan billed at ${billingText}`
      : `≈ ${formatMoney(billingUsd * rate, currency)} / ${cycleUnit} estimate · billed ${billingText} in USD`;

  /* Live validation (shared validators). "" marks a visited, valid field. */
  const checkField = (name: string, value: string, over: { phoneCountry?: string; password?: string } = {}) => {
    switch (name) {
      case "orgName":
        return validateOrganization(value);
      case "orgShortName":
        return validateShortName(value);
      case "adminName":
        return validateName(value, "Your full name is required.");
      case "email":
        return validateEmail(value, "Please enter a valid work email address.");
      case "adminPhone":
        return validatePhone(over.phoneCountry ?? phoneCountry, value);
      case "password":
        return validatePassword(value);
      case "confirmPassword":
        return validateConfirm(value, over.password ?? password);
    }
  };
  const live = (name: string, value: string, extra?: Record<string, string | undefined>) =>
    setFieldErrors((prev) => ({ ...prev, [name]: checkField(name, value) ?? "", ...extra }) as Record<string, string>);
  const invalidCls = (name: string) =>
    fieldErrors[name] ? "!border-red-500 focus:!border-red-500" : fieldErrors[name] === "" ? "!border-[#11ada5]/60" : "";
  const errorMsg = (name: string) =>
    fieldErrors[name] ? (
      <p id={`${name}-error`} className="animate-swap mt-1 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
        <AlertCircle className="mt-px w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{fieldErrors[name]}</span>
      </p>
    ) : null;
  const firstFieldId: Record<string, string> = {
    orgName: "auth-org",
    orgShortName: "auth-short",
    adminName: "auth-admin-name",
    email: "auth-email",
    adminPhone: "auth-phone",
    password: "auth-password",
    confirmPassword: "auth-confirm",
  };
  const submitLock = useRef(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    setLoginStatus(null);
    setCandidates([]);

    if (mode === "login") {
      if (!email.trim()) {
        setError("Please enter your email or username.");
        return;
      }
      if (!password.trim()) {
        setError("Please enter your password.");
        return;
      }
      setSubmitting(true);
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identifier: email.trim(), password }),
        });
        const data = await res.json();
        if (!res.ok || data?.outcome === "invalid") {
          setError(data?.error?.message || "Invalid email/username or password.");
        } else if (Array.isArray(data?.candidates) && data.candidates.length > 1) {
          setCandidates(data.candidates);
          setLoginStatus(
            "This email is registered with more than one organization. Continue in the live workspace to select your organization."
          );
        } else if (data?.users?.length > 0) {
          setLoginStatus("Credentials verified. Continue to your workspace on themagictracker.com.");
        } else {
          setError(data?.error?.message || "Could not complete sign in.");
        }
      } catch {
        setError("Unable to reach the authentication server.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (mode === "another-way" || mode === "forgot-password") {
      const emailErr = validateEmail(email, "Please enter a valid email address.");
      if (emailErr) {
        setFieldErrors({ email: emailErr });
        document.getElementById("auth-email")?.focus();
        return;
      }
      window.open(liveUrl, "_blank", "noopener,noreferrer");
      return;
    }

    // Strict validation for Create Organization (same shared validators as the live checks)
    const values: Record<string, string> = {
      orgName,
      orgShortName,
      adminName,
      email,
      adminPhone,
      password,
      confirmPassword,
    };
    const errs: Record<string, string> = {};
    const all: Record<string, string> = {};
    for (const key of Object.keys(firstFieldId)) {
      const msg = checkField(key, values[key]);
      all[key] = msg ?? "";
      if (msg) errs[key] = msg;
    }
    setFieldErrors(all);
    const firstBad = Object.keys(firstFieldId).find((k) => errs[k]);
    if (firstBad) {
      setError("Please fix the highlighted fields below.");
      document.getElementById(firstFieldId[firstBad])?.focus();
      return;
    }
    if (submitLock.current) return; // no duplicate hand-offs from a double click
    submitLock.current = true;
    window.setTimeout(() => (submitLock.current = false), 2000);

    // Send the lead to Salesforge (server-side) without making the visitor wait; never send the password.
    void fetch("/api/auth/create-organization", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        adminName: adminName.trim(),
        email: email.trim(),
        phoneCountry,
        phone: adminPhone.trim(),
        orgName: orgName.trim(),
        orgShortName: orgShortName.trim(),
        industry,
        country: countryCode,
        plan: selectedPlanParam,
        cycle: selectedCycleParam,
        tracking: clientTracking(),
      }),
    }).catch(() => {});

    window.open(liveUrl, "_blank", "noopener,noreferrer");
  };

  const formCard = (
    <div className={mode === "signup-create" ? "max-w-2xl mx-auto" : "w-full max-w-[420px] mx-auto"}>
      {/* Auth / Create Org Card */}
      <div
        className={`${
          mode === "signup-create"
            ? "bg-white border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 shadow-xs"
            : ""
        } animate-rise`}
      >
        {mode === "signup-create" && (
          <div className="mb-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-section)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)]">
              <span>
                {planDisplay} · {selectedCycleParam === "yearly" ? "Yearly" : "Monthly"}
                {billingText && <span className="text-[var(--text-muted)]"> · {billingText}</span>}
              </span>
              <Link
                href={`/signup?plan=${encodeURIComponent(selectedPlanParam)}&cycle=${selectedCycleParam}`}
                className="font-bold text-[var(--text-primary)] hover:text-[var(--accent-deep)] link-underline"
              >
                Change
              </Link>
            </span>
          </div>
        )}

        <h1 className="font-display text-3xl sm:text-[38px] font-extrabold text-[var(--text-primary)] leading-tight">
          {mode === "login" && "Welcome Back"}
          {mode === "another-way" && "Sign In With A One-Time Email Code"}
          {mode === "forgot-password" && "Reset Your Workspace Password"}
          {mode === "signup-create" && "Create Your Organization"}
        </h1>
        <p className="text-base text-[var(--text-secondary)] mt-2 mb-7 leading-relaxed">
          {mode === "login" && "Sign in to your account to continue."}
          {mode === "another-way" && "Receive a verification code by email to sign in without your password."}
          {mode === "forgot-password" && "Enter your account email to receive password recovery instructions."}
          {mode === "signup-create" &&
            "You'll be the admin for this workspace. We'll email you a link to confirm your address, opening it creates the organization."}
        </p>

        {error && (
          <div role="alert" className="mb-4 p-3 rounded-xl bg-[#fbe9e1] text-[#c2410c] text-xs font-semibold">
            {error}
          </div>
        )}

        {loginStatus && (
          <div role="status" className="mb-4 p-4 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)] text-xs space-y-2">
            <p className="font-semibold">{loginStatus}</p>
            {candidates.length > 1 && (
              <ul className="space-y-1">
                {candidates.map((c) => (
                  <li key={c.userId} className="flex items-center justify-between bg-white/80 px-3 py-1.5 rounded-lg">
                    <span>Role: {c.role || "Member"}</span>
                    <span className="font-semibold">
                      {c.matched ? "Password matches" : "Different password required"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--acc-fill)] text-[var(--acc-fill-fg)] font-semibold hover:bg-[var(--acc-fill-hover)]"
            >
              Open Workspace <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {mode === "signup-create" && (
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-1.5">
                Organization
              </div>

              {/* Row 1: Full-width Organization name */}
              <div>
                <label htmlFor="auth-org" className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                  Organization Name
                </label>
                <input
                  id="auth-org"
                  type="text"
                  maxLength={200}
                  value={orgName}
                  onChange={(e) => { setOrgName(e.target.value); live("orgName", e.target.value); }}
 onBlur={(e) => live("orgName", e.target.value)}
 aria-invalid={fieldErrors.orgName ? true : undefined}
 aria-describedby={fieldErrors.orgName ? "orgName-error" : undefined}
                  placeholder="Acme Corporation"
                  className={`w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20 ${invalidCls("orgName")}`}
                />
                {errorMsg("orgName")}
              </div>

              {/* Row 2: Short name | Industry (optional) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="auth-short" className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                    Short Name
                  </label>
                  <input
                    id="auth-short"
                    type="text"
                    maxLength={10}
                    value={orgShortName}
                    onChange={(e) => { setOrgShortName(e.target.value); live("orgShortName", e.target.value); }}
 onBlur={(e) => live("orgShortName", e.target.value)}
 aria-invalid={fieldErrors.orgShortName ? true : undefined}
 aria-describedby={fieldErrors.orgShortName ? "orgShortName-error" : undefined}
                    placeholder="ACME"
                    className={`w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-[15px] font-mono text-[var(--text-primary)] focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20 ${invalidCls("orgShortName")}`}
                  />
                  <p className="text-xs text-[var(--text-muted)] mt-1.5">
                    Used in your URLs (2-10 chars, letters/numbers/dashes).
                  </p>
                  {errorMsg("orgShortName")}
                </div>
                <div>
                  <label htmlFor="auth-industry" className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                    Industry <span className="text-[var(--text-muted)] font-normal">(Optional)</span>
                  </label>
                  <input
                    id="auth-industry"
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="Technology, Retail, Healthcare..."
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20"
                  />
                </div>
              </div>

              {/* Row 3: Country (optional) | Currency */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="auth-country" className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                    Country <span className="text-[var(--text-muted)] font-normal">(Optional)</span>
                  </label>
                  <select
                    id="auth-country"
                    value={countryCode}
                    onChange={(e) => {
                      const code = e.target.value;
                      setCountryCode(code);
                      const found = COUNTRIES.find((c) => c.code === code);
                      if (found) {
                        setCurrency(found.currency);
                        setPhoneCountry(found.code);
                        if (fieldErrors.adminPhone !== undefined) {
                          const msg = checkField("adminPhone", adminPhone, { phoneCountry: found.code }) ?? "";
                          setFieldErrors((p) => ({ ...p, adminPhone: msg }));
                        }
                      }
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] bg-white focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20"
                  >
                    <option value="">Select a country</option>
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.name} ({c.dial})
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-[var(--text-muted)] mt-1.5">
                    Auto-sets currency and phone dial code.
                  </p>
                </div>
                <div>
                  <label htmlFor="auth-currency" className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                    Currency
                  </label>
                  <select
                    id="auth-currency"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] bg-white focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-[var(--text-muted)] mt-1.5">{estAmount}</p>
                </div>
              </div>

              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-1.5 pt-2">
                Admin Account
              </div>

              {/* Row 4: Full-width Your full name */}
              <div>
                <label htmlFor="auth-admin-name" className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                  Your Full Name
                </label>
                <input
                  id="auth-admin-name"
                  type="text"
                  autoComplete="name"
                  value={adminName}
                  onChange={(e) => { setAdminName(e.target.value); live("adminName", e.target.value); }}
 onBlur={(e) => live("adminName", e.target.value)}
 aria-invalid={fieldErrors.adminName ? true : undefined}
 aria-describedby={fieldErrors.adminName ? "adminName-error" : undefined}
                  placeholder="Jane Doe"
                  className={`w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20 ${invalidCls("adminName")}`}
                />
                {errorMsg("adminName")}
              </div>

              {/* Row 5: Work email | Phone (optional) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="auth-email" className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                    Work Email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="username"
                    maxLength={320}
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); live("email", e.target.value); }}
 onBlur={(e) => live("email", e.target.value)}
 aria-invalid={fieldErrors.email ? true : undefined}
 aria-describedby={fieldErrors.email ? "email-error" : undefined}
                    placeholder="jane@acme.com"
                    className={`w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20 ${invalidCls("email")}`}
                  />
                  {errorMsg("email")}
                </div>

                <PhoneField
                  id="auth-phone"
                  label="Phone Number"
                  country={phoneCountry}
                  value={adminPhone}
                  onCountryChange={(code) => {
                    setPhoneCountry(code);
                    if (fieldErrors.adminPhone !== undefined) {
                      const msg = checkField("adminPhone", adminPhone, { phoneCountry: code }) ?? "";
                      setFieldErrors((p) => ({ ...p, adminPhone: msg }));
                    }
                  }}
                  onValueChange={(value, rejected) => {
                    setAdminPhone(value);
                    live("adminPhone", value, rejected ? { adminPhone: PHONE_DIGITS_ONLY } : undefined);
                  }}
                  onBlur={() => live("adminPhone", adminPhone)}
                  error={fieldErrors.adminPhone}
                />
              </div>

              {/* Row 6: Password | Confirm password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="auth-password" className="block text-sm font-semibold text-[var(--text-primary)]">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setSuggestedPwd(generateStrongPassword())}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-deep)] link-underline"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Suggest
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      maxLength={200}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); live("password", e.target.value, fieldErrors.confirmPassword !== undefined ? { confirmPassword: checkField("confirmPassword", confirmPassword, { password: e.target.value }) ?? "" } : undefined); }}
 onBlur={(e) => live("password", e.target.value)}
 aria-invalid={fieldErrors.password ? true : undefined}
 aria-describedby={fieldErrors.password ? "password-error" : undefined}
                      placeholder="At least 8 characters"
                      className={`w-full px-4 py-3 pr-10 rounded-xl border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20 ${invalidCls("password")}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide passwords" : "Show passwords"}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errorMsg("password")}
                </div>

                <div>
                  <label htmlFor="auth-confirm" className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                    Confirm Password
                  </label>
                  <input
                    id="auth-confirm"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => { setConfirmPassword(e.target.value); live("confirmPassword", e.target.value); }}
 onBlur={(e) => live("confirmPassword", e.target.value)}
 aria-invalid={fieldErrors.confirmPassword ? true : undefined}
 aria-describedby={fieldErrors.confirmPassword ? "confirmPassword-error" : undefined}
                    placeholder="Re-enter password"
                    className={`w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20 ${invalidCls("confirmPassword")}`}
                  />
                  {errorMsg("confirmPassword")}
                </div>
              </div>

              {suggestedPwd && (
                <div className="p-2.5 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Suggested strong password
                    </div>
                    <div className="font-mono text-xs text-[var(--text-primary)]">{suggestedPwd}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPassword(suggestedPwd);
                      setConfirmPassword(suggestedPwd);
                      setFieldErrors((p) => ({ ...p, password: "", confirmPassword: "" }));
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[#11ada5] text-xs font-semibold text-[var(--accent-deep)]"
                  >
                    Use This Password
                  </button>
                </div>
              )}
            </div>
          )}

          {mode !== "signup-create" && (
            <div>
              <label htmlFor="auth-email" className="block text-[15px] font-semibold text-[var(--text-primary)] mb-2">
                {mode === "login" ? "Email Or Username" : "Work Email"}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-email"
                  type={mode === "login" ? "text" : "email"}
                  autoComplete="username"
                  maxLength={320}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (mode !== "login") live("email", e.target.value);
                  }}
                  onBlur={() => mode !== "login" && live("email", email)}
                  aria-invalid={fieldErrors.email ? true : undefined}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  placeholder="you@company.com"
                  className={`w-full pl-10 pr-4 py-3.5 rounded-xl border border-[var(--border-subtle)] bg-white text-base text-[var(--text-primary)] focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20 ${invalidCls("email")}`}
                />
              </div>
              {errorMsg("email")}
            </div>
          )}

          {mode === "login" && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="auth-password" className="block text-[15px] font-semibold text-[var(--text-primary)]">
                  Password
                </label>
                <Link href="/login/sign-in-another-way" className="text-sm font-medium text-[var(--text-secondary)] underline hover:text-[var(--text-primary)]">
                  Try Another Way
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  maxLength={200}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-3.5 rounded-xl border border-[var(--border-subtle)] bg-white text-base text-[var(--text-primary)] focus:outline-none focus:border-[#11ada5] focus:ring-4 focus:ring-[var(--accent)]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[var(--acc-fill)] hover:bg-[var(--acc-fill-hover)] text-[var(--acc-fill-fg)] disabled:opacity-60 text-base font-semibold transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing in…
              </>
            ) : (
              <>
                {mode === "login" && (
                  <>
                    Sign in <ArrowRight className="w-4 h-4" />
                  </>
                )}
                {mode === "another-way" && (
                  <>
                    Send sign-in code <ExternalLink className="w-4 h-4" />
                  </>
                )}
                {mode === "forgot-password" && (
                  <>
                    Continue to password reset <ExternalLink className="w-4 h-4" />
                  </>
                )}
                {mode === "signup-create" && (
                  <>
                    Create organization <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </>
            )}
          </button>
        </form>

        {mode === "login" ? (
          <div className="mt-5 space-y-4">
            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-[var(--border-subtle)]" />
              <span className="px-3 bg-[var(--app-bg)] text-xs text-[var(--text-muted)]">or</span>
              <div className="w-full border-t border-[var(--border-subtle)]" />
            </div>

            <button
              type="button"
              onClick={() => router.push("/login/sign-in-another-way")}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:bg-[var(--bg-muted)] text-[var(--text-primary)] text-[15px] font-semibold transition-colors"
            >
              <Mail className="w-4 h-4 text-[var(--text-secondary)]" />
              Email Me A Sign-In Code
            </button>

            <p className="text-center text-[15px] text-[var(--text-secondary)] pt-1">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="font-bold text-[var(--text-primary)] hover:text-[var(--accent-deep)] link-underline">
                Get started
              </Link>
            </p>
          </div>
        ) : (
          <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
            <div className="flex flex-wrap items-center justify-between gap-3 w-full">
              {mode === "signup-create" ? (
                <p className="text-xs text-[var(--text-muted)] w-full mb-1">
                  By creating an organization you agree to our{" "}
                  <Link href="/terms-of-service" className="text-[var(--accent-deep)] link-underline font-medium">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy-policy" className="text-[var(--accent-deep)] link-underline font-medium">
                    Privacy Policy
                  </Link>
                  .
                </p>
              ) : null}
              <Link href="/login" className="tap font-semibold text-[var(--accent-deep)] link-underline inline-flex items-center gap-1">
                <KeyRound className="w-3.5 h-3.5" /> Already Have An Account? Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (mode === "signup-create") {
    return formCard;
  }

  return (
    <div className="max-w-[960px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center py-4 lg:py-8">
      {/* Left Asset Tag QR Showcase (matching themagictracker.com/login .as__art) */}
      <div className="lg:col-span-6 hidden lg:grid justify-items-center content-center gap-9 min-h-[min(620px,72vh)] px-8 py-12 text-center">
        <div className="relative w-[300px] h-[360px]">
          {/* Secondary backing tag (.as-tag--back) */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 grid gap-[10px] justify-items-center w-[236px] pt-4 px-4 pb-[14px] rounded-[16px]"
            style={{
              backgroundColor: "#ffffff",
              color: "#111110",
              transform: "translate(-28%, -58%) rotate(7deg) scale(0.9)",
              opacity: 0.55,
              filter: "saturate(0.6)",
              boxShadow: "0 28px 50px -30px rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.06)",
            }}
          >
            <div
              className="w-full h-[22px] flex items-center gap-2 text-xs font-semibold tracking-[0.02em] uppercase"
              style={{ color: "#5f5f5a" }}
            >
              <span
                className="w-[22px] h-[22px] rounded-[6px] inline-flex items-center justify-center shrink-0"
                style={{ border: "1px solid rgba(17, 17, 16, 0.1)" }}
              >
                <Image src="/logo.svg" alt="" width={15} height={15} className="w-[15px] h-[15px]" />
              </span>
              <span className="whitespace-nowrap">Asset tag</span>
              <span
                className="ml-auto font-medium whitespace-nowrap"
                style={{ color: "#9a9a94" }}
              >
                Do not remove
              </span>
            </div>

            <div className="w-[150px] h-[150px] flex items-center justify-center">
              <QRCodeSVG
                value="https://themagictracker.com/assets/MON-0118"
                size={150}
                level="M"
                marginSize={2}
                bgColor="#ffffff"
                fgColor="#111110"
              />
            </div>

            <div
              className="text-[20px] font-bold leading-[31px] tracking-[0.06em] tabular-nums"
              style={{ color: "#111110" }}
            >
              MON-0118
            </div>
            <div
              className="text-[13px] font-normal leading-[20.15px] -mt-[6px]"
              style={{ color: "#5f5f5a" }}
            >
              Dell U2723QE
            </div>
            <div
              className="w-full pt-[9px] text-xs font-normal leading-[17.05px] text-center"
              style={{
                borderTop: "1px dashed rgba(17, 17, 16, 0.18)",
                color: "#83837d",
              }}
            >
              Scan to view or report an issue
            </div>
          </div>

          {/* Primary front QR Asset Tag sticker (.as-tag) */}
          <div
            className="absolute left-1/2 top-1/2 grid gap-[10px] justify-items-center w-[236px] pt-4 px-4 pb-[14px] rounded-[16px]"
            style={{
              backgroundColor: "#ffffff",
              color: "#111110",
              transform: "translate(-50%, -50%) rotate(-4deg)",
              boxShadow: "0 28px 50px -30px rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.06)",
            }}
          >
            <div
              className="w-full h-[22px] flex items-center gap-2 text-xs font-semibold tracking-[0.02em] uppercase"
              style={{ color: "#5f5f5a" }}
            >
              <span
                className="w-[22px] h-[22px] rounded-[6px] inline-flex items-center justify-center shrink-0"
                style={{ border: "1px solid rgba(17, 17, 16, 0.1)" }}
              >
                <Image src="/logo.svg" alt="" width={15} height={15} className="w-[15px] h-[15px]" />
              </span>
              <span className="whitespace-nowrap">Asset tag</span>
              <span
                className="ml-auto font-medium whitespace-nowrap"
                style={{ color: "#9a9a94" }}
              >
                Do not remove
              </span>
            </div>

            <div className="w-[150px] h-[150px] flex items-center justify-center">
              <QRCodeSVG
                value="https://themagictracker.com/assets/LAP-0412"
                size={150}
                level="M"
                marginSize={2}
                bgColor="#ffffff"
                fgColor="#111110"
                title="Asset Tag QR Code For LAP-0412"
              />
            </div>

            <div
              className="text-[20px] font-bold leading-[31px] tracking-[0.06em] tabular-nums"
              style={{ color: "#111110" }}
            >
              LAP-0412
            </div>
            <div
              className="text-[13px] font-normal leading-[20.15px] -mt-[6px]"
              style={{ color: "#5f5f5a" }}
            >
              ThinkPad T14 · IT
            </div>
            <div
              className="w-full pt-[9px] text-xs font-normal leading-[17.05px] text-center"
              style={{
                borderTop: "1px dashed rgba(17, 17, 16, 0.18)",
                color: "#83837d",
              }}
            >
              Scan to view or report an issue
            </div>
          </div>

          {/* Floating status chip (.as__chip) */}
          <div className="absolute left-1/2 -bottom-[30px] -translate-x-1/2 inline-flex items-center gap-2 whitespace-nowrap px-[14px] py-[8px] rounded-full bg-[var(--bg-card)] text-[var(--text-primary)] text-[13px] font-semibold leading-[20.15px] shadow-[0_12px_26px_-16px_rgba(0,0,0,0.4)] border border-[var(--border-subtle)] dark:border-[var(--border-subtle)]">
            <span className="w-2 h-2 rounded-full bg-[var(--acc)]" />
            <span>Scanned just now · Floor 3</span>
          </div>
        </div>

        <p className="text-[15px] font-normal leading-[23.25px] text-[var(--text-secondary)] text-center max-w-[32ch]">
          Sign in to see where every asset is, and who has it.
        </p>
      </div>

      {/* Right Sign-In Form */}
      <div className="lg:col-span-6 w-full">{formCard}</div>
    </div>
  );
}

export function AuthExperience({ mode }: { mode: AuthMode }) {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-[var(--text-muted)]">Loading…</div>}>
      <AuthExperienceInner mode={mode} />
    </Suspense>
  );
}
