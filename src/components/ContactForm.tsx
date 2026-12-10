"use client";

import React, { useRef, useState } from "react";
import { Mail, AlertCircle, CheckCircle2 } from "lucide-react";
import { getCountry } from "@/lib/countries";
import { SITE_CONFIG } from "@/data/site";
import { PhoneField } from "@/components/forms/PhoneField";
import {
  CONTACT_CATEGORIES,
  CONTACT_FIELDS,
  MESSAGE_MAX,
  buildContactMessage,
  validateContactField,
  type ContactField,
  type ContactPayload,
} from "@/lib/contact";
import { DEFAULT_COUNTRY, PHONE_DIGITS_ONLY } from "@/lib/phone";

export const CATEGORIES = CONTACT_CATEGORIES;
export type Category = (typeof CATEGORIES)[number];

type FieldName = Exclude<ContactField, "category">;
type FieldErrors = Partial<Record<FieldName, string>>;
const FIELDS = CONTACT_FIELDS.filter((f): f is FieldName => f !== "category");

const inputBase =
  "w-full min-h-[49px] px-4 py-3 rounded-xl border text-[15px] text-[var(--text-primary)] bg-[var(--bg-input)] placeholder:text-[var(--text-muted)] outline-none transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none focus:ring-4";

function inputClass(invalid: boolean, valid: boolean) {
  if (invalid) return `${inputBase} border-[#dc2626] focus:border-[#dc2626] focus:ring-[#dc2626]/15`;
  if (valid) return `${inputBase} border-[var(--accent)]/60 focus:border-[var(--accent)] focus:ring-[var(--accent)]/15`;
  return `${inputBase} border-[var(--border-subtle)] hover:border-[var(--border-strong)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/15`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="animate-swap mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#dc2626] dark:text-[#f87171]">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

interface ContactFormProps {
  /** Lets the page preselect a category; the form manages its own when omitted. */
  category?: Category;
  onCategoryChange?: (c: Category) => void;
}

export function ContactForm({ category: controlled, onCategoryChange }: ContactFormProps = {}) {
  const [submitting, setSubmitting] = useState(false);
  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [ownCategory, setOwnCategory] = useState<Category>("General");
  const category = controlled ?? ownCategory;
  const setCategory = (c: Category) => {
    setOwnCategory(c);
    setPreparedMailto(null);
    onCategoryChange?.(c);
  };
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [error, setError] = useState("");
  const [prepared, setPrepared] = useState<{ href: string; category: Category } | null>(null);
  // A prepared link goes stale if the category changes afterwards.
  const preparedMailto = prepared && prepared.category === category ? prepared.href : null;
  const setPreparedMailto = (href: string | null) => setPrepared(href ? { href, category } : null);
  const fieldRefs = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  const payloadOf = (field: FieldName, value: string, c = country): Partial<ContactPayload> => ({
    ...values,
    country: c,
    category,
    [field]: value,
  });

  const update = (field: FieldName, raw: string) => {
    const value = raw;
    setValues((prev) => ({ ...prev, [field]: value }));
    setPreparedMailto(null);
    // Validate live from the first keystroke; errors clear the moment the value is valid.
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateContactField(field, payloadOf(field, value)),
    }));
  };

  const blur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateContactField(field, payloadOf(field, values[field])) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    const next: FieldErrors = {};
    for (const f of FIELDS) next[f] = validateContactField(f, payloadOf(f, values[f]));
    setErrors(next);
    setTouched({ name: true, email: true, phone: true, subject: true, message: true });

    const firstInvalid = FIELDS.find((f) => next[f]);
    if (firstInvalid) {
      setPreparedMailto(null);
      setError("Please fix the highlighted fields before sending your request.");
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    const payload: ContactPayload = {
      name: values.name.trim(),
      email: values.email.trim(),
      country,
      dialCode: getCountry(country).dial,
      phone: values.phone.trim(),
      subject: values.subject.trim(),
      category,
      message: values.message.trim(),
    };
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          tracking: (window as unknown as { salesforgeTracking?: () => unknown }).salesforgeTracking?.(),
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; errors?: Record<string, string> } | null;
      if (res.status === 400 && data?.errors) {
        const server = data.errors;
        setErrors((prev) => ({ ...prev, ...Object.fromEntries(FIELDS.filter((f) => server[f]).map((f) => [f, server[f]])) }));
        setTouched({ name: true, email: true, phone: true, subject: true, message: true });
        const bad = FIELDS.find((f) => server[f]);
        if (bad) fieldRefs.current[bad]?.focus();
        setError(server.form ?? "Please fix the highlighted fields before sending your request.");
        return;
      }
      if (!res.ok || !data?.ok) {
        setError("We could not check your request. Please try again.");
        return;
      }
    } catch {
      setError("We could not reach the server. Please check your connection and try again.");
      return;
    } finally {
      setSubmitting(false);
    }

    const href = `mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(
      `[${category}] ${payload.subject}`
    )}&body=${encodeURIComponent(buildContactMessage(payload))}`;
    setPreparedMailto(href);
    window.location.assign(href);
  };

  const fieldProps = (field: FieldName) => {
    const invalid = Boolean(touched[field] && errors[field]);
    const valid = Boolean(touched[field] && !errors[field] && values[field].trim());
    return {
      id: `contact-${field}`,
      value: values[field],
      onBlur: () => blur(field),
      "aria-invalid": invalid || undefined,
      "data-valid": valid || undefined,
      "aria-describedby": invalid ? `contact-${field}-error` : undefined,
      className: inputClass(invalid, valid),
    };
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-elevated)] sm:p-8">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[image:var(--grad-brand)]" />
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] mb-1">
        Send A Support Request
      </h2>
      <p className="text-sm text-[var(--text-secondary)] mb-6">
        Fill in your details and we will prepare a message for our support team.
      </p>

      {error && (
        <div
          role="alert"
          className="animate-swap mb-5 p-3.5 rounded-xl bg-[#fbe9e1] dark:bg-[#f97316]/15 text-[#c2410c] dark:text-[#fb923c] text-sm flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {preparedMailto && (
        <p role="status" className="animate-pop mb-5 inline-flex items-center gap-2 rounded-xl bg-[var(--accent-soft)] p-4 text-sm font-semibold text-[var(--accent-deep)]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          Your message is checked. Your email app is opening so you can send it.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5">
              Full Name *
            </label>
            <input
              {...fieldProps("name")}
              ref={(node) => {
                fieldRefs.current.name = node;
              }}
              type="text"
              maxLength={200}
              required
              autoComplete="name"
              onChange={(e) => update("name", e.target.value)}
              placeholder="Your name"
            />
            <FieldError id="contact-name-error" message={touched.name ? errors.name : undefined} />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5">
              Work Email *
            </label>
            <input
              {...fieldProps("email")}
              ref={(node) => {
                fieldRefs.current.email = node;
              }}
              type="email"
              maxLength={320}
              required
              autoComplete="email"
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@organization.com"
            />
            <FieldError id="contact-email-error" message={touched.email ? errors.email : undefined} />
          </div>
        </div>

        <PhoneField
          id="contact-phone"
          country={country}
          value={values.phone}
          inputRef={(node) => {
            fieldRefs.current.phone = node;
          }}
          onCountryChange={(c) => {
            setCountry(c);
            setPreparedMailto(null);
            if (touched.phone) {
              const phone = values.phone;
              setErrors((p) => ({ ...p, phone: validateContactField("phone", { country: c, phone }) }));
            }
          }}
          onValueChange={(v, rejected) => {
            setValues((p) => ({ ...p, phone: v }));
            setPreparedMailto(null);
            setTouched((p) => ({ ...p, phone: true }));
            setErrors((p) => ({ ...p, phone: rejected ? PHONE_DIGITS_ONLY : validateContactField("phone", { country, phone: v }) }));
          }}
          onBlur={() => blur("phone")}
          error={touched.phone ? errors.phone : undefined}
        />

        <fieldset>
          <legend className="block text-[13px] font-semibold text-[var(--text-primary)] mb-2">Category</legend>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <label key={c} className="cursor-pointer">
                <input
                  type="radio"
                  name="contact-category"
                  value={c}
                  checked={category === c}
                  onChange={() => setCategory(c)}
                  className="peer sr-only"
                />
                <span className="inline-flex min-h-10 items-center rounded-full border border-[var(--border-subtle)] px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] peer-checked:border-[var(--accent)] peer-checked:bg-[var(--accent-soft)] peer-checked:font-semibold peer-checked:text-[var(--accent-deep)] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--accent)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[var(--bg-card)] motion-reduce:transition-none">
                  {c}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

          <div>
            <label htmlFor="contact-subject" className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5">
              Subject *
            </label>
            <input
              {...fieldProps("subject")}
              ref={(node) => {
                fieldRefs.current.subject = node;
              }}
              type="text"
              required
              onChange={(e) => update("subject", e.target.value)}
              placeholder="How can we help?"
            />
            <FieldError id="contact-subject-error" message={touched.subject ? errors.subject : undefined} />
          </div>

        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <label htmlFor="contact-message" className="block text-[13px] font-semibold text-[var(--text-primary)]">
              Message *
            </label>
            <span className="text-xs tabular-nums text-[var(--text-muted)]" aria-hidden="true">
              {values.message.length}/{MESSAGE_MAX}
            </span>
          </div>
          <textarea
            {...fieldProps("message")}
            ref={(node) => {
              fieldRefs.current.message = node;
            }}
            rows={5}
            maxLength={MESSAGE_MAX + 200}
            required
            onChange={(e) => update("message", e.target.value)}
            placeholder="Describe your organization, question, or issue..."
          />
          <FieldError id="contact-message-error" message={touched.message ? errors.message : undefined} />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary btn-shine group w-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-card)]"
        >
          <Mail className="w-4 h-4" />
          {submitting ? "Checking Details..." : "Send Support Request"}
        </button>
      </form>
    </div>
  );
}
