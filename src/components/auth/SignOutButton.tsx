"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, LogOut } from "lucide-react";

interface SignOutButtonProps {
  /**
   * Ends the session with whatever owns it (e.g. the workspace API).
   * This marketing site keeps no session of its own, so the default only
   * clears client-side state.
   */
  onSignOut?: () => Promise<void> | void;
  /** Where to go afterwards. */
  redirectTo?: "/signed-out" | "/login";
  className?: string;
  children?: React.ReactNode;
}

/** Keys this site may use for client-side auth state. */
const SESSION_KEY_PREFIX = "mt.auth";

function clearClientSession() {
  try {
    for (const store of [localStorage, sessionStorage]) {
      Object.keys(store)
        .filter((k) => k.startsWith(SESSION_KEY_PREFIX))
        .forEach((k) => store.removeItem(k));
    }
  } catch {
    /* storage unavailable */
  }
}

export function SignOutButton({ onSignOut, redirectTo = "/signed-out", className = "", children }: SignOutButtonProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const signOut = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await onSignOut?.();
    } finally {
      clearClientSession();
      router.replace(redirectTo);
    }
  };

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={busy}
      aria-busy={busy || undefined}
      className={
        className ||
        "inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)] disabled:opacity-70 motion-reduce:transition-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      }
    >
      {busy ? (
        <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
      ) : (
        <LogOut className="size-4" aria-hidden="true" />
      )}
      {busy ? "Signing Out…" : children ?? "Sign Out"}
    </button>
  );
}
