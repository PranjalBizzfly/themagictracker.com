"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, EyeOff, Loader2, Send } from "lucide-react";
import { clientTracking } from "@/lib/salesforge/tracking";
import { AMA_CATEGORIES, LIMITS, validateSubmitField, type SubmitField, type SubmitPayload } from "@/lib/ama/types";

const inputBase =
  "w-full min-h-[49px] px-4 py-3 rounded-xl border text-[15px] text-[var(--text-primary)] bg-[var(--bg-input)] placeholder:text-[var(--text-muted)] outline-none transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none focus:ring-4";
const inputClass = (invalid: boolean) =>
  `${inputBase} ${invalid ? "border-[#dc2626] focus:border-[#dc2626] focus:ring-[#dc2626]/15" : "border-[var(--border-subtle)] hover:border-[var(--border-strong)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/15"}`;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#dc2626] dark:text-[#f87171]">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

const labelClass = "mb-1.5 block text-sm font-semibold text-[var(--text-primary)]";
const hintClass = "font-normal text-[var(--text-muted)]";

export function AmaForm() {
  const [values, setValues] = useState({ name: "", email: "", category: "" as string, question: "" });
  const [anonymous, setAnonymous] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<SubmitField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<SubmitField, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const inFlight = useRef(false);
  const refs = useRef<Partial<Record<SubmitField, HTMLElement | null>>>({});

  const payload = (over: Partial<typeof values> = {}): Partial<SubmitPayload> => ({
    ...values,
    ...over,
    category: (over.category ?? values.category) as SubmitPayload["category"],
    anonymous,
  });

  const set = (f: SubmitField, v: string) => {
    setValues((p) => ({ ...p, [f]: v }));
    if (touched[f]) setErrors((p) => ({ ...p, [f]: validateSubmitField(f, payload({ [f]: v })) }));
  };
  const blur = (f: SubmitField) => {
    setTouched((p) => ({ ...p, [f]: true }));
    setErrors((p) => ({ ...p, [f]: validateSubmitField(f, payload()) }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (inFlight.current) return; // blocks double clicks before React re-renders
    setError("");
    const fields: SubmitField[] = ["name", "email", "category", "question"];
    const next: typeof errors = {};
    for (const f of fields) next[f] = validateSubmitField(f, payload());
    setErrors(next);
    setTouched({ name: true, email: true, category: true, question: true });
    const bad = fields.find((f) => next[f]);
    if (bad) {
      setError("Please fix the highlighted fields.");
      refs.current[bad]?.focus();
      return;
    }
    inFlight.current = true;
    setSubmitting(true);
    try {
      const res = await fetch("/api/ama/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, anonymous, website, tracking: clientTracking() }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string; error?: string; errors?: typeof errors } | null;
      if (res.ok && data?.ok) {
        setSuccess(data.message ?? "Thank you for your question!");
        setValues({ name: "", email: "", category: "", question: "" });
        setAnonymous(false);
        setTouched({});
        setErrors({});
      } else if (data?.errors) {
        setErrors(data.errors);
        setError("Please fix the highlighted fields.");
      } else {
        setError(data?.error ?? "We couldn't submit your question. Please try again.");
      }
    } catch {
      setError("We couldn't reach the server. Check your connection and try again.");
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div role="status" className="animate-swap space-y-4 py-4 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--bg-muted)] text-[var(--accent-deep)]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="font-display card-h3 text-[var(--text-primary)]">{success}</p>
        <button type="button" className="btn-secondary" onClick={() => setSuccess("")}>
          Ask another question
        </button>
      </div>
    );
  }

  const q = values.question.length;
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={submitting}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ama-name" className={labelClass}>
            Your name <span className={hintClass}>(optional)</span>
          </label>
          <input
            id="ama-name"
            ref={(el) => void (refs.current.name = el)}
            value={anonymous ? "" : values.name}
            disabled={anonymous}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => blur("name")}
            maxLength={LIMITS.nameMax + 20}
            autoComplete="name"
            placeholder={anonymous ? "Hidden: you're asking anonymously" : "e.g. Priya"}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "ama-name-err" : undefined}
            className={`${inputClass(!!errors.name)} disabled:cursor-not-allowed disabled:opacity-60`}
          />
          <FieldError id="ama-name-err" message={errors.name} />
        </div>
        <div>
          <label htmlFor="ama-email" className={labelClass}>
            Email <span className={hintClass}>(optional, for follow-up)</span>
          </label>
          <input
            id="ama-email"
            ref={(el) => void (refs.current.email = el)}
            type="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => blur("email")}
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "ama-email-err" : undefined}
            className={inputClass(!!errors.email)}
          />
          <FieldError id="ama-email-err" message={errors.email} />
        </div>
      </div>

      <div>
        <label htmlFor="ama-category" className={labelClass}>
          Category
        </label>
        <select
          id="ama-category"
          ref={(el) => void (refs.current.category = el)}
          value={values.category}
          onChange={(e) => set("category", e.target.value)}
          onBlur={() => blur("category")}
          aria-invalid={!!errors.category}
          aria-describedby={errors.category ? "ama-category-err" : undefined}
          className={inputClass(!!errors.category)}
        >
          <option value="">Choose a category</option>
          {AMA_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <FieldError id="ama-category-err" message={errors.category} />
      </div>

      <div>
        <label htmlFor="ama-question" className={labelClass}>
          Your question
        </label>
        <textarea
          id="ama-question"
          ref={(el) => void (refs.current.question = el)}
          value={values.question}
          onChange={(e) => set("question", e.target.value)}
          onBlur={() => blur("question")}
          rows={5}
          maxLength={LIMITS.questionMax + 200}
          placeholder="What would you like to ask?"
          aria-invalid={!!errors.question}
          aria-describedby={`ama-question-count${errors.question ? " ama-question-err" : ""}`}
          className={`${inputClass(!!errors.question)} resize-y`}
        />
        <div className="mt-1.5 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <FieldError id="ama-question-err" message={errors.question} />
          </div>
          <p id="ama-question-count" className={`shrink-0 text-xs tabular-nums ${q > LIMITS.questionMax ? "font-semibold text-[#dc2626]" : "text-[var(--text-muted)]"}`}>
            {q}/{LIMITS.questionMax}
          </p>
        </div>
      </div>

      <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3.5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--accent)]">
        <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]" />
        <span className="text-sm leading-relaxed text-[var(--text-secondary)]">
          <span className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
            <EyeOff className="h-4 w-4" aria-hidden="true" /> Submit anonymously
          </span>
          Your name is not saved and never shown. Questions are published as &ldquo;Anonymous&rdquo;. Without anonymity, your name is shown only if we approve it.
        </span>
      </label>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {error && (
        <p role="alert" className="flex items-center gap-2 rounded-xl border border-[#dc2626]/30 bg-[#dc2626]/5 px-4 py-3 text-sm font-medium text-[#dc2626] dark:text-[#f87171]">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}

      <button type="submit" disabled={submitting} className="btn-primary w-full min-h-12 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Submitting…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" /> Submit question
          </>
        )}
      </button>
      <p className="text-xs text-[var(--text-muted)]">Questions are reviewed before anything is published. We only use your email to follow up on your question.</p>
    </form>
  );
}
