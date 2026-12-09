"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Archive, Check, Eye, EyeOff, Loader2, LogOut, Pencil, Search, Star, Trash2, X } from "lucide-react";
import { AMA_CATEGORIES, AMA_STATUSES, LIMITS, STATUS_LABEL, STATUS_TRANSITIONS, displayAuthor, type AmaQuestion, type AmaStatus } from "@/lib/ama/types";

interface ListResult {
  items: AmaQuestion[];
  total: number;
  page: number;
  pageSize: number;
  counts: Record<AmaStatus, number>;
  shortlistedCount: number;
  all: number;
}

const STATUS_TONE: Record<AmaStatus, string> = {
  pending: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  shortlisted: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  approved: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  answered: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
  published: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  rejected: "bg-red-500/15 text-red-700 dark:text-red-300",
  archived: "bg-slate-500/15 text-slate-600 dark:text-slate-300",
};

const field =
  "min-h-11 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/15";
const smallBtn =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-50";

const fmt = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

function StatusBadge({ status }: { status: AmaStatus }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_TONE[status]}`}>{STATUS_LABEL[status]}</span>;
}

async function api<T>(url: string, method: string, body?: unknown): Promise<T> {
  const res = await fetch(url, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (res.status === 401) {
    window.location.reload();
    throw new Error("Session expired.");
  }
  if (!res.ok) throw new Error(data.error ?? "Request failed.");
  return data;
}

export function AdminDashboard() {
  const router = useRouter();
  const [view, setView] = useState<"all" | "shortlist" | AmaStatus>("all");
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<ListResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [openId, setOpenId] = useState<string | null>(null);
  const seq = useRef(0);

  const load = useCallback(async () => {
    const id = ++seq.current;
    setLoading(true);
    const p = new URLSearchParams({ page: String(page), sort, pageSize: "20" });
    if (q.trim()) p.set("q", q.trim());
    if (category) p.set("category", category);
    if (view === "shortlist") p.set("shortlisted", "1");
    else if (view !== "all") p.set("status", view);
    try {
      const r = await api<ListResult>(`/api/ama/admin/questions?${p}`, "GET");
      if (id === seq.current) {
        setData(r);
        setError("");
      }
    } catch (e) {
      if (id === seq.current) setError(e instanceof Error ? e.message : "Couldn't load questions.");
    } finally {
      if (id === seq.current) setLoading(false);
    }
  }, [q, category, sort, view, page]);

  useEffect(() => {
    const t = setTimeout(() => void load(), q ? 300 : 0);
    return () => clearTimeout(t);
  }, [load, q]);

  const flash = (m: string) => {
    setNotice(m);
    setTimeout(() => setNotice(""), 3500);
  };

  async function bulk(action: "shortlist" | "unshortlist" | "status" | "delete", status?: AmaStatus) {
    if (!selected.size) return;
    if (action === "delete" && !confirm(`Permanently delete ${selected.size} question(s)? This cannot be undone.`)) return;
    try {
      const r = await api<{ changed: number; skipped: number }>("/api/ama/admin/bulk", "POST", { ids: [...selected], action, status });
      flash(`${r.changed} updated${r.skipped ? `, ${r.skipped} skipped (not allowed from their current status)` : ""}.`);
      setSelected(new Set());
      void load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Bulk action failed.");
    }
  }

  async function quick(id: string, body: Record<string, unknown>) {
    try {
      await api(`/api/ama/admin/questions/${id}`, "PATCH", body);
      void load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Update failed.");
    }
  }

  async function logout() {
    await api("/api/ama/admin/logout", "POST").catch(() => undefined);
    router.refresh();
  }

  const items = data?.items ?? [];
  const allSelected = items.length > 0 && items.every((i) => selected.has(i.id));
  const tabs: { key: "all" | "shortlist" | AmaStatus; label: string; count?: number }[] = [
    { key: "all", label: "All", count: data?.all },
    { key: "shortlist", label: "Shortlist", count: data?.shortlistedCount },
    ...AMA_STATUSES.map((s) => ({ key: s, label: STATUS_LABEL[s], count: data?.counts[s] })),
  ];
  const open = items.find((i) => i.id === openId) ?? null;
  const pages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display section-h2 text-[var(--text-primary)]">AMA questions</h1>
          <p className="text-sm text-[var(--text-secondary)]">Review, answer and publish visitor questions.</p>
        </div>
        <button type="button" onClick={logout} className={smallBtn}>
          <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
        </button>
      </div>

      <div role="tablist" aria-label="Status filter" className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={view === t.key}
            type="button"
            onClick={() => {
              setView(t.key);
              setPage(1);
              setSelected(new Set());
            }}
            className={`min-h-10 shrink-0 whitespace-nowrap rounded-full border px-3.5 text-sm font-semibold ${
              view === t.key ? "border-transparent bg-[var(--acc-fill)] text-[var(--acc-fill-fg)]" : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
            }`}
          >
            {t.label}
            {t.count !== undefined && <span className="ml-1.5 opacity-70">{t.count}</span>}
          </button>
        ))}
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search questions, answers, names and emails"
            placeholder="Search questions, answers, names, emails"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            className={`${field} w-full pl-9`}
          />
        </div>
        <select aria-label="Filter by category" value={category} onChange={(e) => (setCategory(e.target.value), setPage(1))} className={field}>
          <option value="">All categories</option>
          {AMA_CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select aria-label="Sort by date" value={sort} onChange={(e) => setSort(e.target.value as "newest" | "oldest")} className={field}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      {(error || notice) && (
        <p role={error ? "alert" : "status"} className={`mt-3 rounded-xl px-4 py-2.5 text-sm font-medium ${error ? "bg-[#dc2626]/10 text-[#dc2626] dark:text-[#f87171]" : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"}`}>
          {error || notice}
        </p>
      )}

      {selected.size > 0 && (
        <div className="sticky top-2 z-20 mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-2.5 shadow-[var(--shadow-card)]">
          <span className="px-1 text-sm font-semibold">{selected.size} selected</span>
          <button type="button" className={smallBtn} onClick={() => void bulk("shortlist")}>
            <Star className="h-4 w-4" aria-hidden="true" /> Shortlist
          </button>
          <button type="button" className={smallBtn} onClick={() => void bulk("unshortlist")}>
            Remove from shortlist
          </button>
          <button type="button" className={smallBtn} onClick={() => void bulk("status", "approved")}>
            <Check className="h-4 w-4" aria-hidden="true" /> Approve
          </button>
          <button type="button" className={smallBtn} onClick={() => void bulk("status", "rejected")}>
            Reject
          </button>
          <button type="button" className={smallBtn} onClick={() => void bulk("status", "archived")}>
            <Archive className="h-4 w-4" aria-hidden="true" /> Archive
          </button>
          <button type="button" className={`${smallBtn} text-[#dc2626]`} onClick={() => void bulk("delete")}>
            <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
          </button>
        </div>
      )}

      <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]" aria-busy={loading}>
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          <input
            type="checkbox"
            aria-label="Select all on this page"
            checked={allSelected}
            onChange={() => setSelected(allSelected ? new Set() : new Set(items.map((i) => i.id)))}
            className="h-6 w-6 shrink-0 accent-[var(--accent)]"
          />
          <span className="flex-1">Question</span>
          {loading && <Loader2 className="h-4 w-4 animate-spin" aria-label="Loading" />}
          <span className="hidden w-36 sm:block">Status</span>
          <span className="w-24 text-right">Actions</span>
        </div>
        {!items.length && !loading && <p className="p-8 text-center text-sm text-[var(--text-secondary)]">No questions match this view.</p>}
        <ul>
          {items.map((it) => (
            <li key={it.id} className="flex items-start gap-3 border-b border-[var(--border-subtle)] px-4 py-3 last:border-b-0">
              <input
                type="checkbox"
                aria-label={`Select question: ${it.question.slice(0, 60)}`}
                checked={selected.has(it.id)}
                onChange={() =>
                  setSelected((s) => {
                    const n = new Set(s);
                    if (n.has(it.id)) n.delete(it.id);
                    else n.add(it.id);
                    return n;
                  })
                }
                className="mt-0.5 h-6 w-6 shrink-0 accent-[var(--accent)]"
              />
              <button type="button" onClick={() => setOpenId(it.id)} className="min-w-0 flex-1 text-left">
                <span className="line-clamp-2 break-words text-[15px] font-semibold text-[var(--text-primary)] [overflow-wrap:anywhere]">{it.question}</span>
                <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)]">
                  <span className="sm:hidden">
                    <StatusBadge status={it.status} />
                  </span>
                  <span>{it.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{fmt(it.createdAt)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{it.anonymous ? "Anonymous" : it.name || "No name"}</span>
                </span>
              </button>
              <span className="hidden w-36 shrink-0 sm:block">
                <StatusBadge status={it.status} />
              </span>
              <span className="flex w-24 shrink-0 justify-end gap-1">
                <button
                  type="button"
                  aria-label={it.shortlisted ? "Remove from shortlist" : "Shortlist"}
                  aria-pressed={it.shortlisted}
                  disabled={["rejected", "archived"].includes(it.status) && !it.shortlisted}
                  onClick={() => void quick(it.id, { shortlisted: !it.shortlisted })}
                  className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[var(--bg-muted)] disabled:opacity-40"
                >
                  <Star className={`h-4 w-4 ${it.shortlisted ? "fill-amber-400 text-amber-500" : "text-[var(--text-muted)]"}`} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Open question" onClick={() => setOpenId(it.id)} className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[var(--bg-muted)]">
                  <Pencil className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {pages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3 text-sm">
          <button type="button" className={smallBtn} disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span className="text-[var(--text-secondary)]">
            Page {page} of {pages} · {data?.total} questions
          </span>
          <button type="button" className={smallBtn} disabled={page >= pages} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
      )}

      {open && (
        <QuestionPanel
          key={open.id}
          q={open}
          onClose={() => setOpenId(null)}
          onChanged={() => void load()}
          onDeleted={() => {
            setOpenId(null);
            flash("Question deleted.");
            void load();
          }}
        />
      )}
    </div>
  );
}

function QuestionPanel({ q, onClose, onChanged, onDeleted }: { q: AmaQuestion; onClose: () => void; onChanged: () => void; onDeleted: () => void }) {
  const [item, setItem] = useState(q);
  const [answer, setAnswer] = useState(q.answer);
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const dirty = answer.trim() !== item.answer.trim();
  const locked = item.published;

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  async function run(label: string, body: Record<string, unknown>, okText: string) {
    if (busy) return;
    setBusy(label);
    setMsg(null);
    try {
      const r = await api<{ question: AmaQuestion }>(`/api/ama/admin/questions/${item.id}`, "PATCH", body);
      setItem(r.question);
      setAnswer(r.question.answer);
      setMsg({ ok: true, text: okText });
      onChanged();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : "Failed." });
    } finally {
      setBusy("");
    }
  }

  async function remove() {
    if (!confirm("Permanently delete this question? This cannot be undone.")) return;
    setBusy("delete");
    try {
      await api(`/api/ama/admin/questions/${item.id}`, "DELETE");
      onDeleted();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : "Delete failed." });
      setBusy("");
    }
  }

  const moves = STATUS_TRANSITIONS[item.status].filter((s) => s !== "answered");
  const canPublish = !!answer.trim() && !["rejected", "archived"].includes(item.status);

  return (
    createPortal(
    <div className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/50 sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Question details" className="flex max-h-[100dvh] w-full max-w-3xl flex-col overflow-hidden bg-[var(--bg-card)] outline-none sm:max-h-[90dvh] sm:rounded-3xl sm:border sm:border-[var(--border-subtle)]">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-3">
          <div className="flex items-center gap-2">
            <StatusBadge status={item.status} />
            {item.shortlisted && <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-label="Shortlisted" />}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-[var(--bg-muted)]">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto overscroll-contain px-5 py-5">
          <div>
            <p className="whitespace-pre-line break-words text-base font-semibold leading-relaxed text-[var(--text-primary)] [overflow-wrap:anywhere]">{item.question}</p>
            <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              <Meta k="Submitted" v={fmt(item.createdAt)} />
              <Meta k="Updated" v={fmt(item.updatedAt)} />
              <Meta k="Submitter (private)" v={item.anonymous ? "Anonymous submission" : item.name || "No name given"} />
              <Meta k="Email (private)" v={item.email || "Not provided"} />
              {item.publishedAt && <Meta k="Published" v={fmt(item.publishedAt)} />}
              {item.adminId && <Meta k="Last edited by" v={item.adminId} />}
            </dl>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Category
              <select value={item.category} disabled={locked || !!busy} onChange={(e) => void run("cat", { category: e.target.value }, "Category updated.")} className={`${field} mt-1 w-full font-normal`}>
                {AMA_CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-semibold">
              Status
              <select value="" disabled={!moves.length || !!busy} onChange={(e) => e.target.value && void run("status", { status: e.target.value }, "Status updated.")} className={`${field} mt-1 w-full font-normal`}>
                <option value="">Move to…</option>
                {moves.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABEL[s]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={!!busy || (["rejected", "archived"].includes(item.status) && !item.shortlisted)} className={smallBtn} onClick={() => void run("sl", { shortlisted: !item.shortlisted }, item.shortlisted ? "Removed from shortlist." : "Shortlisted.")}>
              <Star className="h-4 w-4" aria-hidden="true" /> {item.shortlisted ? "Remove from shortlist" : "Shortlist"}
            </button>
            {!item.anonymous && item.name && (
              <button type="button" disabled={!!busy} className={smallBtn} onClick={() => void run("name", { showName: !item.showName }, item.showName ? "Name hidden publicly." : "Name will be shown publicly.")}>
                {item.showName ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                {item.showName ? `Hide name (shows "${displayAuthor(item)}")` : "Show name publicly"}
              </button>
            )}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="ama-answer" className="text-sm font-semibold">
                Answer {item.published && <span className="font-normal text-[var(--text-muted)]">(edits go live only after you publish again)</span>}
              </label>
              <button type="button" onClick={() => setPreview(!preview)} className="inline-flex min-h-10 items-center px-2 text-sm font-semibold text-[var(--accent-deep)]">
                {preview ? "Edit" : "Preview"}
              </button>
            </div>
            {preview ? (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4">
                <p className="mb-2 text-xs font-semibold text-[var(--accent-deep)]">{item.category}</p>
                <p className="font-display break-words font-semibold text-[var(--text-primary)] [overflow-wrap:anywhere]">{item.question}</p>
                <p className="mt-3 whitespace-pre-line break-words text-[15px] leading-relaxed text-[var(--text-secondary)] [overflow-wrap:anywhere]">{answer.trim() || "No answer yet."}</p>
                <p className="mt-3 text-xs text-[var(--text-muted)]">Asked by {displayAuthor(item)}</p>
              </div>
            ) : (
              <>
                <textarea
                  id="ama-answer"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  rows={8}
                  maxLength={LIMITS.answerMax}
                  disabled={["rejected", "archived"].includes(item.status)}
                  placeholder="Write your answer…"
                  className={`${field} w-full py-3 leading-relaxed disabled:opacity-60`}
                />
                <p className="mt-1 text-right text-xs tabular-nums text-[var(--text-muted)]">
                  {answer.length}/{LIMITS.answerMax}
                </p>
              </>
            )}
          </div>

          {msg && (
            <p role={msg.ok ? "status" : "alert"} className={`text-sm font-medium ${msg.ok ? "text-emerald-700 dark:text-emerald-300" : "text-[#dc2626] dark:text-[#f87171]"}`}>
              {msg.text}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] px-5 py-3">
          <button type="button" disabled={!!busy || !dirty} className={smallBtn} onClick={() => void run("save", { answer }, "Draft saved.")}>
            {busy === "save" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Save draft
          </button>
          {item.published ? (
            <>
              <button type="button" disabled={!!busy || dirty || item.publishedAnswer === item.answer} className="btn-primary min-h-10 px-4 py-2 text-sm disabled:opacity-50" onClick={() => void run("pub", { action: "publish" }, "Updated answer published.")}>
                Republish changes
              </button>
              <button type="button" disabled={!!busy} className={smallBtn} onClick={() => void run("unpub", { action: "unpublish" }, "Unpublished. No longer visible to the public.")}>
                Unpublish
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={!!busy || dirty || !canPublish}
              title={dirty ? "Save the draft first" : !canPublish ? "Write an answer first" : undefined}
              className="btn-primary min-h-10 px-4 py-2 text-sm disabled:opacity-50"
              onClick={() => void run("pub", { action: "publish" }, "Published. It is now visible on the AMA page.")}
            >
              {busy === "pub" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Publish
            </button>
          )}
          <span className="flex-1" />
          <button type="button" disabled={!!busy} className={`${smallBtn} text-[#dc2626]`} onClick={() => void remove()}>
            <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
          </button>
        </div>
      </div>
    </div>
    , document.body)
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-2">
      <dt className="shrink-0 text-[var(--text-muted)]">{k}:</dt>
      <dd className="min-w-0 break-words text-[var(--text-primary)] [overflow-wrap:anywhere]">{v}</dd>
    </div>
  );
}
