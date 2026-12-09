"use client";

import React, { useCallback, useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Minus, ArrowRight } from "lucide-react";
import { PRICING_PLANS } from "@/data/site";
import { fetchLivePlans, type LivePlan } from "@/lib/api";
import { CurrencySelector } from "./CurrencySelector";
import { CurrencyDisclosure, PlanPrice, type BillingCycle } from "./PlanPrice";

const PLAN_IDS = PRICING_PLANS.map((p) => p.id as string);

function SignupPlanSelectorInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // The URL is the source of truth, so the choice survives refresh, back/forward
  // and links into /signup?plan=…&cycle=… from anywhere on the site.
  const planParam = searchParams.get("plan")?.toLowerCase() ?? "";
  const selectedId = PLAN_IDS.includes(planParam) ? planParam : "pro";
  const cycle: BillingCycle = searchParams.get("cycle") === "yearly" ? "yearly" : "monthly";

  const updateQuery = useCallback(
    (next: { plan?: string; cycle?: BillingCycle }) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("plan", next.plan ?? selectedId);
      params.set("cycle", next.cycle ?? cycle);
      router.replace(`/signup?${params.toString()}`, { scroll: false });
    },
    [router, searchParams, selectedId, cycle]
  );
  const setSelectedId = (plan: string) => updateQuery({ plan });
  const setCycle = (c: BillingCycle) => updateQuery({ cycle: c });
  const [livePlans, setLivePlans] = useState<Record<string, LivePlan>>({});
  const [loading, setLoading] = useState(true);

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

  const selectedPlan = PRICING_PLANS.find((p) => p.id === selectedId) ?? PRICING_PLANS[1];

  const handleContinue = () => {
    router.push(`/register?plan=${encodeURIComponent(selectedPlan.id)}&cycle=${cycle}`);
  };

  return (
    <div className="space-y-10">
      {/* Centered Header matching themagictracker.com/signup */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="eyebrow-pill">
          <span className="eyebrow-dot" />
          Choose Your Plan
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] leading-tight">
          Pick The Plan That Fits Your Organization
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          You can upgrade, downgrade, or cancel anytime. Every plan includes a full workspace for
          your organization with role-based access.
        </p>

        {/* Billing Toggle */}
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <div
            role="group"
            aria-label="Billing period"
            className="inline-flex items-center p-1 rounded-xl bg-[var(--bg-muted)] border border-[var(--border-subtle)]"
          >
            <button
              type="button"
              aria-pressed={cycle === "monthly"}
              onClick={() => setCycle("monthly")}
              className={`px-4 py-1.5 pointer-coarse:min-h-10 rounded-lg text-sm font-semibold transition-colors ${
                cycle === "monthly"
                  ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:hover:text-[var(--text-primary)]"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={cycle === "yearly"}
              onClick={() => setCycle("yearly")}
              className={`px-4 py-1.5 pointer-coarse:min-h-10 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-2 ${
                cycle === "yearly"
                  ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:hover:text-[var(--text-primary)]"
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
      </div>

      {/* 3 Selectable Plan Cards */}
      <div className="mx-auto grid w-full max-w-xl grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
        {PRICING_PLANS.map((plan) => {
          const isSelected = plan.id === selectedId;
          const live = livePlans[plan.id];

          const quotaItems = live
            ? [
                live.max_assets === -1 ? "Unlimited assets" : `${live.max_assets} assets`,
                live.max_users === -1 ? "Unlimited users" : `${live.max_users} users`,
                live.max_locations === -1
                  ? "Unlimited locations"
                  : `${live.max_locations} location${live.max_locations === 1 ? "" : "s"}`,
                live.qr_batch_limit === -1
                  ? "QR labels, Unlimited per batch"
                  : `QR labels, ${live.qr_batch_limit} per batch`,
              ]
            : [];

          return (
            <div
              key={plan.id}
              data-plan={plan.id}
              data-selected={isSelected || undefined}
              onClick={() => setSelectedId(plan.id)}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between cursor-pointer transition-all border ${
                isSelected
                  ? "bg-[var(--bg-card)] border-[var(--accent)] ring-2 ring-[var(--accent)]/25 shadow-[0_18px_40px_-16px_rgba(17,173,165,0.2)] dark:shadow-[0_18px_40px_-16px_rgba(45,212,200,0.16)]"
                  : "bg-[var(--bg-section)]/70 border-[var(--border-subtle)] hover:bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
                    {plan.name}
                  </h2>
                  {plan.featured && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--acc-fill)] text-[var(--acc-fill-fg)]">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="text-sm text-[var(--text-secondary)] min-h-[42px]">{plan.summary}</p>

                <PlanPrice
                  live={live}
                  cycle={cycle}
                  loading={loading}
                  staticFree={plan.monthlyLabel === "Free"}
                />

                {quotaItems.length > 0 && (
                  <ul className="mt-5 space-y-2.5">
                    {quotaItems.map((q) => (
                      <li key={q} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                        <Check className="w-4 h-4 text-[var(--accent-deep)] shrink-0 mt-0.5" />
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <ul className={`${quotaItems.length > 0 ? "mt-2.5" : "mt-5"} space-y-2.5`}>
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
                <button
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={isSelected ? `${plan.name} plan selected` : `Select ${plan.name} plan`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(plan.id);
                  }}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isSelected
                      ? "bg-[var(--acc-fill)] text-[var(--acc-fill-fg)]"
                      : "bg-[var(--bg-muted)] hover:bg-[var(--border-subtle)] text-[var(--text-primary)]"
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="w-4 h-4" />
                      Selected
                    </>
                  ) : (
                    "Select Plan"
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <CurrencyDisclosure />

      {/* Continue CTA matching themagictracker.com/signup */}
      <div className="flex flex-col items-center gap-3 pt-2">
        <button
          type="button"
          onClick={handleContinue}
          className="btn-primary btn-shine"
        >
          Continue With {selectedPlan.name}
          <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-xs text-[var(--text-muted)]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[var(--accent-deep)] link-underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export function SignupPlanSelector() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-[var(--text-muted)]">Loading plans…</div>}>
      <SignupPlanSelectorInner />
    </Suspense>
  );
}
