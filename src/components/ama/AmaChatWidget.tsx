"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertCircle, ChevronDown, ChevronUp, Loader2, MessageCircleQuestion, Minus, Send, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { clientTracking } from "@/lib/salesforge/tracking";
import { AMA_CATEGORIES, LIMITS, validateSubmitField, type AmaCategory, type PublicAmaItem, type PublicAmaPage } from "@/lib/ama/types";

/**
 * Floating "Ask Me" chatbot. It reuses the existing AMA workflow: questions go to
 * POST /api/ama/questions (stored as pending, moderated in the admin), and the suggested
 * answers come from GET /api/ama/public (published questions only). No separate AMA system.
 */

interface Msg {
  id: number;
  role: "bot" | "user";
  text: string;
  /** A published answer shown as a bot reply. */
  answer?: { question: string; category: string };
  error?: boolean;
}

const WELCOME = `Hi! Ask me anything about ${SITE_CONFIG.name}: tracking assets, maintenance, or how we work. Selected questions are answered publicly after review.`;
const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-card)]";

function checkAll(p: { name: string; email: string; category: AmaCategory; question: string; anonymous: boolean }) {
  const out: Partial<Record<"question" | "name" | "email" | "category", string>> = {};
  for (const f of ["category", "name", "email", "question"] as const) {
    const m = validateSubmitField(f, p);
    if (m) out[f] = m;
  }
  return out;
}

function FieldMsg({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-[#dc2626] dark:text-[#f87171]">
      <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" /> {message}
    </p>
  );
}

export function AmaChatWidget() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ id: 0, role: "bot", text: WELCOME }]);
  const [draft, setDraft] = useState("");
  const [category, setCategory] = useState<AmaCategory | "">("");
  const [anonymous, setAnonymous] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [showDetails, setShowDetails] = useState(true);
  const [sending, setSending] = useState(false);
  type Field = "question" | "name" | "email" | "category";
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [popular, setPopular] = useState<PublicAmaItem[]>([]);
  const [website, setWebsite] = useState(""); // honeypot, same as the form
  const sentQuestions = useRef(new Set<string>()); // accepted questions this visit, to block accidental repeats
  const nextId = useRef(1);
  const inFlight = useRef(false);
  const loaded = useRef(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  const push = useCallback((m: Omit<Msg, "id">) => setMessages((prev) => [...prev, { ...m, id: nextId.current++ }]), []);

  // Published answers as suggestions, fetched once when the chat is first opened.
  useEffect(() => {
    if (!open || loaded.current) return;
    loaded.current = true;
    fetch("/api/ama/public?pageSize=3")
      .then((r) => (r.ok ? (r.json() as Promise<PublicAmaPage>) : null))
      .then((d) => d && setPopular(d.items ?? []))
      .catch(() => {});
  }, [open]);

  // Focus moves into the chat when it opens and back to the launcher when it closes.
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      wasOpen.current = true;
      return () => window.clearTimeout(t);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      launcherRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending, open]);

  if (pathname.startsWith("/admin")) return null;

  const showAnswer = (item: PublicAmaItem) => {
    push({ role: "user", text: item.question });
    push({ role: "bot", text: item.answer, answer: { question: item.question, category: item.category } });
  };

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    if (inFlight.current) return;
    const payload = { name: anonymous ? "" : name.trim(), email: email.trim(), category: category as AmaCategory, question: draft, anonymous };
    const found = checkAll(payload);
    if (Object.keys(found).length) {
      setErrors(found);
      const first = found.category ? "ama-chat-category" : found.name ? "ama-chat-name" : found.email ? "ama-chat-email" : "ama-chat-input";
      if (first !== "ama-chat-input") setShowDetails(true);
      window.setTimeout(() => document.getElementById(first)?.focus(), 0);
      return;
    }
    const key = draft.trim().toLowerCase().replace(/\s+/g, " ");
    if (sentQuestions.current.has(key)) {
      setErrors({ question: "You've already sent this question. Ask something new." });
      inputRef.current?.focus();
      return;
    }
    setErrors({});
    inFlight.current = true;
    setSending(true);
    const asked = draft.trim();
    push({ role: "user", text: asked });
    setDraft("");
    try {
      const res = await fetch("/api/ama/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, website, tracking: clientTracking() }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string; error?: string; errors?: Record<string, string> } | null;
      if (res.ok && data?.ok) {
        sentQuestions.current.add(key);
        push({ role: "bot", text: data.message ?? "Thank you for your question! It will be reviewed before being published." });
      } else if (res.status === 400 && data?.errors) {
        // The server re-checks everything; show its messages next to the fields and keep the text.
        const e = data.errors;
        setErrors({ question: e.question, name: e.name, email: e.email, category: e.category });
        if (e.name || e.email || e.category) setShowDetails(true);
        setDraft(asked);
        setMessages((prev) => prev.slice(0, -1)); // drop the bubble for a question that was not accepted
      } else {
        push({
          role: "bot",
          text:
            data?.error ||
            (res.status === 429 ? "You're sending questions too quickly. Please wait a moment and try again." : "We couldn't submit your question. Please try again."),
          error: true,
        });
        setDraft(asked); // keep the text so nothing is lost
      }
    } catch {
      push({ role: "bot", text: "We couldn't reach the server. Check your connection and try again.", error: true });
      setDraft(asked);
    } finally {
      inFlight.current = false;
      setSending(false);
      inputRef.current?.focus();
    }
  }

  const left = LIMITS.questionMax - draft.length;
  const draftState = { name: anonymous ? "" : name, email, category: category as AmaCategory, question: draft, anonymous };
  const blurCheck = (f: Field) => setErrors((p) => ({ ...p, [f]: validateSubmitField(f, draftState) }));
  const liveClear = (f: Field) => {
    if (errors[f]) setErrors((p) => ({ ...p, [f]: undefined }));
  };
  const fieldClass =
    "w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 disabled:opacity-60";

  return (
    <>
      {/* Launcher: small, bottom-right; sits above the mobile action bar. */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Ask Me Anything chat"
        aria-expanded={open}
        aria-controls="ama-chat-panel"
        tabIndex={open ? -1 : 0}
        className={`ama-launcher fixed bottom-[4.75rem] right-4 z-[41] inline-flex h-12 items-center gap-2 rounded-full bg-[image:var(--grad-brand)] pl-3.5 pr-4 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(11,122,118,0.85)] transition-[transform,opacity] duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:bottom-6 md:right-6 ${focusRing} ${
          open ? "pointer-events-none scale-75 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <MessageCircleQuestion className="size-5" aria-hidden="true" />
        Ask Me
      </button>

      <section
        id="ama-chat-panel"
        role="dialog"
        aria-label="Ask Me Anything"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-x-3 bottom-3 z-50 flex h-[min(38rem,calc(100dvh-1.5rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-elevated)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:inset-x-auto sm:right-4 sm:w-[24rem] md:bottom-6 md:right-6 ${
          open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-95 opacity-0"
        }`}
      >
        <header className="flex items-center gap-3 bg-[image:var(--grad-brand)] px-4 py-3 text-white">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20">
            <MessageCircleQuestion className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-[15px] font-extrabold leading-tight">Ask Me Anything</h2>
            <p className="truncate text-xs text-white/80">{SITE_CONFIG.name} · reviewed before publishing</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Minimize chat"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white motion-reduce:transition-none"
          >
            <Minus className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div ref={logRef} role="log" aria-live="polite" aria-label="Conversation" className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[var(--bg-section)] px-3.5 py-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "rounded-br-md bg-[var(--acc-fill)] text-[var(--acc-fill-fg)]"
                    : m.error
                      ? "rounded-bl-md border border-[#dc2626]/40 bg-[var(--bg-card)] text-[#b91c1c] dark:text-[#f87171]"
                      : "rounded-bl-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]"
                }`}
              >
                {m.answer && <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-[var(--text-muted)]">Published answer · {m.answer.category}</p>}
                {m.text}
              </div>
            </div>
          ))}

          {messages.length === 1 && popular.length > 0 && (
            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-[var(--text-muted)]">Already answered:</p>
              {popular.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => showAnswer(p)}
                  className={`block w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-left text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] motion-reduce:transition-none ${focusRing}`}
                >
                  {p.question}
                </button>
              ))}
            </div>
          )}

          {sending && (
            <div className="flex justify-start" role="status" aria-label="Sending your question">
              <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 text-sm text-[var(--text-muted)]">
                <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> Sending…
              </div>
            </div>
          )}
        </div>

        <form onSubmit={send} noValidate aria-busy={sending} className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)] p-3">
          {/* Honeypot: hidden from people, bots fill it. */}
          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" name="website" />

          <button
            type="button"
            onClick={() => setShowDetails((v) => !v)}
            aria-expanded={showDetails}
            aria-controls="ama-chat-details"
            className={`mb-2 flex w-full items-center gap-2 rounded-xl border bg-[var(--bg-section)] px-3 py-2 text-left text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] motion-reduce:transition-none ${
              errors.category || errors.name || errors.email ? "border-[#dc2626]" : "border-[var(--border-subtle)]"
            } ${focusRing}`}
          >
            <ShieldCheck className="size-4 shrink-0 text-[var(--accent-deep)]" aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate">Your details · {category || "Choose a category"}</span>
            {showDetails ? <ChevronDown className="size-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" /> : <ChevronUp className="size-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />}
          </button>

          {showDetails && (
            <div id="ama-chat-details" className="mb-2 space-y-2">
              <label className="flex cursor-pointer items-start gap-2.5 px-1 text-[13px] text-[var(--text-primary)]">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => {
                    setAnonymous(e.target.checked);
                    if (e.target.checked) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  className="mt-0.5 size-4 shrink-0 accent-[var(--accent)]"
                />
                <span>
                  <span className="block font-bold">Ask anonymously</span>
                  <span className="block text-xs text-[var(--text-muted)]">(name is not saved or shown)</span>
                </span>
              </label>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="ama-chat-name" className="sr-only">Your name (optional)</label>
                  <input
                    id="ama-chat-name"
                    value={anonymous ? "" : name}
                    disabled={anonymous}
                    onChange={(e) => {
                      setName(e.target.value);
                      liveClear("name");
                    }}
                    onBlur={() => blurCheck("name")}
                    maxLength={LIMITS.nameMax + 20}
                    autoComplete="name"
                    placeholder={anonymous ? "Hidden" : "Your name"}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "ama-chat-name-err" : undefined}
                    className={`${fieldClass} ${errors.name ? "border-[#dc2626]" : ""}`}
                  />
                </div>
                <div>
                  <label htmlFor="ama-chat-email" className="sr-only">Email for follow-up (optional)</label>
                  <input
                    id="ama-chat-email"
                    type="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      liveClear("email");
                    }}
                    onBlur={() => blurCheck("email")}
                    maxLength={LIMITS.emailMax + 20}
                    autoComplete="email"
                    placeholder="you@company.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "ama-chat-email-err" : undefined}
                    className={`${fieldClass} ${errors.email ? "border-[#dc2626]" : ""}`}
                  />
                </div>
              </div>
              <FieldMsg id="ama-chat-name-err" message={errors.name} />
              <FieldMsg id="ama-chat-email-err" message={errors.email} />

              <div>
                <label htmlFor="ama-chat-category" className="sr-only">Category (required)</label>
                <select
                  id="ama-chat-category"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value as AmaCategory | "");
                    liveClear("category");
                  }}
                  onBlur={() => blurCheck("category")}
                  required
                  aria-invalid={!!errors.category}
                  aria-describedby={errors.category ? "ama-chat-category-err" : undefined}
                  className={`${fieldClass} ${category ? "" : "text-[var(--text-muted)]"} ${errors.category ? "border-[#dc2626]" : ""}`}
                >
                  <option value="">Select a category</option>
                  {AMA_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <FieldMsg id="ama-chat-category-err" message={errors.category} />
              </div>
              <p className="px-1 text-[11px] text-[var(--text-muted)]">Email is optional, kept private and used only to follow up.</p>
            </div>
          )}

          <div className="flex items-end gap-2">
            <label htmlFor="ama-chat-input" className="sr-only">Your question</label>
            <textarea
              id="ama-chat-input"
              ref={inputRef}
              value={draft}
              rows={2}
              maxLength={LIMITS.questionMax + 50}
              onChange={(e) => {
                setDraft(e.target.value);
                liveClear("question");
              }}
              onBlur={() => {
                if (draft.trim()) blurCheck("question");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  void send();
                }
              }}
              aria-invalid={!!errors.question}
              aria-describedby={errors.question ? "ama-chat-question-err" : "ama-chat-hint"}
              placeholder="Type your question..."
              className={`${fieldClass} min-h-[3rem] flex-1 resize-none rounded-xl ${errors.question ? "border-[#dc2626]" : ""}`}
            />
            <button
              type="submit"
              disabled={sending || !draft.trim() || left < 0}
              aria-label="Send question"
              className={`flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--acc-fill)] text-[var(--acc-fill-fg)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none ${focusRing}`}
            >
              {sending ? <Loader2 className="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <Send className="size-5" aria-hidden="true" />}
            </button>
          </div>
          <div className="mt-1.5">
            <FieldMsg id="ama-chat-question-err" message={errors.question} />
          </div>
          <div id="ama-chat-hint" className="mt-1 flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
            <Link href="/ama#answers" className="font-semibold underline-offset-2 hover:underline">Browse answered questions</Link>
            <span className={left < 0 ? "font-semibold text-[#dc2626]" : ""}>
              {left < 0
                ? `${-left} too many`
                : draft.trim().length > 0 && draft.trim().length < LIMITS.questionMin
                  ? `At least ${LIMITS.questionMin} characters`
                  : `${left} characters left · Enter to send`}
            </span>
          </div>
        </form>
      </section>
    </>
  );
}
