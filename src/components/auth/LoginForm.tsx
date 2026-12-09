"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Lock, Mail } from "lucide-react";
import { validateEmail } from "@/lib/validation";
import { WORKSPACE_URL } from "./config";
import { AuthCard, AuthInput, CardBadge, FormAlert, GoogleButton, PrimaryButton, accentLink, focusRing } from "./primitives";

export interface LoginCredentials {
  identifier: string;
  password: string;
}

export type LoginResult =
  | { ok: true; message: string; continueUrl?: string }
  | { ok: false; message: string };

const LOGIN_URL = `${WORKSPACE_URL}/login`;

/** Default handler: verifies credentials through the existing /api/auth/login proxy. */
export async function verifyLogin({ identifier, password }: LoginCredentials): Promise<LoginResult> {
  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || data?.outcome === "invalid") {
      return { ok: false, message: data?.error?.message || "Invalid email/username or password." };
    }
    if (Array.isArray(data?.candidates) && data.candidates.length > 1) {
      return {
        ok: true,
        message:
          "This email is registered with more than one organization. Continue in the workspace to choose yours.",
        continueUrl: LOGIN_URL,
      };
    }
    if (data?.users?.length > 0) {
      return { ok: true, message: "Credentials verified. Continue to your workspace.", continueUrl: LOGIN_URL };
    }
    return { ok: false, message: data?.error?.message || "Could not complete sign in." };
  } catch {
    return { ok: false, message: "Unable to reach the authentication server. Please try again." };
  }
}

export function LoginForm({ onLogin = verifyLogin }: { onLogin?: (c: LoginCredentials) => Promise<LoginResult> }) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LoginResult | null>(null);
  const idRef = useRef<HTMLInputElement>(null);
  const pwRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);

  const [touched, setTouched] = useState({ identifier: false, password: false });

  // Existing behaviour: usernames without "@" are still accepted by the auth API.
  const checkId = (value: string) => {
    const v = value.trim();
    return !v ? "Enter your email ID or username." : v.includes("@") ? validateEmail(v) : undefined;
  };
  const checkPw = (value: string) => (value ? undefined : "Enter your password.");

  const validate = () => {
    const next = { identifier: checkId(identifier), password: checkPw(password) };
    setErrors(next);
    setTouched({ identifier: true, password: true });
    return next;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;
    setResult(null);
    const v = validate();
    if (v.identifier || v.password) {
      (v.identifier ? idRef : pwRef).current?.focus();
      return;
    }
    submittingRef.current = true;
    setSubmitting(true);
    try {
      setResult(await onLogin({ identifier: identifier.trim(), password }));
    } finally {
      setSubmitting(false);
      submittingRef.current = false;
    }
  };

  return (
    <AuthCard
      badge={<CardBadge icon={<Lock />}>Secure Sign-In</CardBadge>}
      title="Welcome Back"
      subtitle="Sign in to access your workspace and pick up where you left off."
    >
      <form noValidate onSubmit={onSubmit} className="space-y-4">
        <AuthInput
          inputRef={idRef}
          label="Email ID Or Username"
          name="identifier"
          required
          icon={Mail}
          autoComplete="username"
          placeholder="Enter your email ID or username"
          value={identifier}
          onChange={(e) => {
            setIdentifier(e.target.value);
            setTouched((t) => ({ ...t, identifier: true }));
            setErrors((p) => ({ ...p, identifier: checkId(e.target.value) }));
          }}
          onBlur={() => {
            setTouched((t) => ({ ...t, identifier: true }));
            setErrors((p) => ({ ...p, identifier: checkId(identifier) }));
          }}
          error={touched.identifier ? errors.identifier : undefined}
          valid={touched.identifier && !errors.identifier && Boolean(identifier.trim())}
        />
        <div>
          <AuthInput
            inputRef={pwRef}
            label="Password"
            name="password"
            required
            password
            icon={Lock}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setTouched((t) => ({ ...t, password: true }));
              setErrors((p) => ({ ...p, password: checkPw(e.target.value) }));
            }}
            onBlur={() => {
              setTouched((t) => ({ ...t, password: true }));
              setErrors((p) => ({ ...p, password: checkPw(password) }));
            }}
            error={touched.password ? errors.password : undefined}
          />
          <div className="mt-2 flex items-center justify-between gap-3 text-xs">
            <Link href="/forgot-password" className={`tap rounded font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] ${focusRing}`}>
              Forgot Password?
            </Link>
            <Link href="/login/sign-in-another-way" className={accentLink}>
              Try Another Way
            </Link>
          </div>
        </div>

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
                Continue To Workspace
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </FormAlert>
        )}

        <PrimaryButton type="submit" loading={submitting} loadingText="Signing In…">
          Sign In
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
        </PrimaryButton>
      </form>

      <GoogleButton />

      <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
        Don&apos;t have an account?{" "}
        <Link href="/register" className={accentLink}>
          Sign up →
        </Link>
      </p>
    </AuthCard>
  );
}
