"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Minus, ArrowRight } from "lucide-react";
import { PRICING_PLANS } from "@/data/site";
import { fetchLivePlans, type LivePlan } from "@/lib/api";
import { Reveal } from "@/components/MotionPrimitives";
import { CurrencySelector } from "@/components/CurrencySelector";
import { CurrencyDisclosure, PlanPrice } from "@/components/PlanPrice";

export function PricingSection() {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  const [livePlans, setLivePlans] = useState<Record<string, LivePlan>>({});
  const [loading, setLoading] = useState(true);
  // Sliding highlight behind the active billing option.
  const monthlyRef = useRef<HTMLButtonElement>(null);
  const yearlyRef = useRef<HTMLButtonElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = cycle === "monthly" ? monthlyRef.current : yearlyRef.current;
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [cycle]);

  useEffect(() => {
    let active = true;
    fetchLivePlans().then((plans) => {
      if (!active) return;
      if (plans) {
        const mapped: Record<string, LivePlan> = {};
        for (const p of plans) {
          if (p.name) mapped[p.name.toLowerCase()] = p;
        }
        setLivePlans(mapped);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* Billing Toggle */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
        <div
          role="group"
          aria-label="Billing period"
          className="relative inline-flex items-center p-1 rounded-xl bg-[var(--bg-muted)] border border-[var(--border-subtle)]"
        >
          {indicator && (
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 rounded-lg bg-[var(--bg-card)] shadow-xs transition-[left,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ left: indicator.left, width: indicator.width }}
            />
          )}
          <button
            ref={monthlyRef}
            type="button"
            aria-pressed={cycle === "monthly"}
            onClick={() => setCycle("monthly")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              cycle === "monthly"
                ? `relative z-10 text-[var(--text-primary)] ${indicator ? "" : "bg-[var(--bg-card)] shadow-xs"}`
                : "relative z-10 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            ref={yearlyRef}
            aria-pressed={cycle === "yearly"}
            onClick={() => setCycle("yearly")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-2 ${
              cycle === "yearly"
                ? `relative z-10 text-[var(--text-primary)] ${indicator ? "" : "bg-[var(--bg-card)] shadow-xs"}`
                : "relative z-10 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Yearly
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-deep)]">
              Save 17%
            </span>
          </button>
        </div>
        <CurrencySelector align="left" size="full" />
      </div>

      {/* Plan Cards */}
      <div className="mx-auto grid w-full max-w-xl grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
        {PRICING_PLANS.map((plan, idx) => (
          <Reveal key={plan.id} delayMs={idx * 60} className="h-full">
          <div
            className={`tile-hover h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between border ${
              plan.featured
                ? "tile-featured bg-[var(--bg-card)] border-[var(--accent)] ring-1 ring-[var(--accent)]/20 shadow-[0_18px_40px_-16px_rgba(17,173,165,0.18)] dark:shadow-[0_18px_40px_-16px_rgba(45,212,200,0.16)]"
                : "bg-[var(--bg-card)] border-[var(--border-subtle)]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-display card-h3 text-[var(--text-primary)]">
                  {plan.name}
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    plan.featured
                      ? "bg-[var(--accent-soft)] text-[var(--accent-deep)]"
                      : "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                  }`}
                >
                  {plan.badge}
                </span>
              </div>
              <p className="text-[15px] text-[var(--text-secondary)] min-h-[44px] leading-relaxed">{plan.summary}</p>

              <PlanPrice
                live={livePlans[plan.id]}
                cycle={cycle}
                loading={loading}
                staticFree={plan.monthlyLabel === "Free"}
              />

              {livePlans[plan.id] && (
                <ul className="mt-5 space-y-2.5">
                  {[
                    livePlans[plan.id].max_assets === -1
                      ? "Unlimited assets"
                      : `${livePlans[plan.id].max_assets} assets`,
                    livePlans[plan.id].max_users === -1
                      ? "Unlimited users"
                      : `${livePlans[plan.id].max_users} users`,
                    livePlans[plan.id].max_locations === -1
                      ? "Unlimited locations"
                      : `${livePlans[plan.id].max_locations} location${
                          livePlans[plan.id].max_locations === 1 ? "" : "s"
                        }`,
                    livePlans[plan.id].qr_batch_limit === -1
                      ? "QR labels, Unlimited per batch"
                      : `QR labels, ${livePlans[plan.id].qr_batch_limit} per batch`,
                  ].map((q) => (
                    <li key={q} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                      <Check className="w-4 h-4 text-[var(--accent-deep)] shrink-0 mt-0.5" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              )}

              <ul className={`${livePlans[plan.id] ? "mt-2.5" : "mt-5"} space-y-2.5`}>
                {plan.features.map((feat) => (
                  <li
                    key={feat.label}
                    className={`flex items-start gap-2.5 text-sm ${
                      feat.included ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {feat.included ? (
                      <Check className="w-4 h-4 text-[var(--accent-deep)] shrink-0 mt-0.5" />
                    ) : (
                      <Minus className="w-4 h-4 text-[var(--text-muted)]/50 shrink-0 mt-0.5" />
                    )}
                    <span>{feat.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <Link
                href={`${plan.ctaHref}&cycle=${cycle}`}
                className={`group w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-[background-color,translate,box-shadow] duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                  plan.featured
                    ? "btn-shine bg-[var(--acc-fill)] hover:bg-[var(--acc-fill-hover)] text-[var(--acc-fill-fg)] hover:shadow-[0_10px_24px_-10px_rgba(45,212,200,0.55)]"
                    : "hover:shadow-md bg-[var(--bg-muted)] hover:bg-[var(--border-subtle)] text-[var(--text-primary)]"
                }`}
              >
                {plan.ctaLabel}
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </Link>
            </div>
          </div>
          </Reveal>
        ))}
      </div>
      <CurrencyDisclosure />
    </div>
  );
}
