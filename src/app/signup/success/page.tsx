import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Success",
  description: "Your organization has been created in The Magic Tracker.",
  alternates: { canonical: "/signup/success" },
};

export default function SignupSuccessPage() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container-x max-w-lg">
        <div className="bg-white border border-[var(--border-subtle)] rounded-2xl p-7 sm:p-9 space-y-5 shadow-xs">
          <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              You&apos;re All Set!
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Your organization has been created. We&apos;ve sent your login details to your email
              address.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)] space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-deep)]">
              Check your inbox
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              You&apos;ll receive two emails: your admin credentials, and a link to verify this
              address. You can sign in straight away and verify it later.
            </p>
          </div>

          <Link
            href="/login"
            className="btn-primary w-full"
          >
            Go To Sign In
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
