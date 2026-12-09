import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Mail, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Check Email",
  description: "Open the 24-hour confirmation link sent to your email address to finish creating your organization.",
  alternates: { canonical: "/signup/check-email" },
};

export default function SignupCheckEmailPage() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container-x max-w-lg">
        <div className="bg-white border border-[var(--border-subtle)] rounded-2xl p-7 sm:p-9 space-y-5 shadow-xs">
          <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center">
            <Mail className="w-5 h-5" />
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              Confirm Your Email
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              We&apos;ve sent a confirmation link to your email address.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)] space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-deep)]">
              One more step
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              Your organization isn&apos;t created yet, opening that link is what sets it up. The
              link is good for 24 hours. If it doesn&apos;t arrive, check your spam folder, then
              sign up again with a different address.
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
