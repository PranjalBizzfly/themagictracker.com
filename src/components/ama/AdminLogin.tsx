"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";

export function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/ama/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (res.ok) router.refresh();
      else setError(data?.error ?? "Sign-in failed.");
    } catch {
      setError("Couldn't reach the server.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-elevated)] sm:p-8">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-muted)] text-[var(--accent-deep)]">
        <Lock className="h-5 w-5" aria-hidden="true" />
      </span>
      <h1 className="font-display card-h3 mt-4 text-[var(--text-primary)]">AMA admin</h1>
      {!configured ? (
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Admin access is not configured. Set <code>AMA_ADMIN_PASSWORD</code> (12+ characters) on the server to enable it.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-4 space-y-4">
          <div>
            <label htmlFor="ama-admin-pw" className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]">
              Password
            </label>
            <input
              id="ama-admin-pw"
              type="password"
              autoComplete="current-password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              required
              className="min-h-[49px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-4 py-3 text-[15px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/15"
            />
          </div>
          {error && (
            <p role="alert" className="text-sm font-medium text-[#dc2626] dark:text-[#f87171]">
              {error}
            </p>
          )}
          <button type="submit" disabled={busy || !pw} className="btn-primary w-full min-h-12 disabled:opacity-70">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
            Sign in
          </button>
        </form>
      )}
    </div>
  );
}
