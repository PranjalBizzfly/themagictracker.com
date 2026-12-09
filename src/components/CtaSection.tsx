import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { Photo } from "@/components/Photo";

const STEPS = ["Import your spreadsheet", "Print QR labels", "Allocate to your team"];

export function CtaSection() {
  return (
    <section className="page-hero tex-grid section-y overflow-hidden border-t border-[var(--border-subtle)]">
      <div aria-hidden="true" className="aurora" />
      <div className="container-x relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:py-6">
        <Reveal variant="group" className="space-y-6 text-center lg:text-left">
          <span className="eyebrow-pill">
            <span className="eyebrow-dot" />
            Free Plan Available · No Credit Card Required
          </span>
          <h2 className="font-display cta-h2 text-balance text-[var(--text-primary)]">
            Every Asset Your Organization Owns, <span className="text-gradient">In One Place.</span>
          </h2>
          <p className="section-lead mx-auto max-w-xl text-[var(--text-secondary)] lg:mx-0">
            Start free on the Beginner plan, import your existing spreadsheet, and print QR labels the
            same day.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
            {STEPS.map((step) => (
              <li key={step} className="flex items-center gap-2 text-[15px] font-semibold text-[var(--text-primary)]">
                <Check aria-hidden="true" className="size-4 text-[var(--accent-deep)]" />
                {step}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link href="/signup" className="btn-primary btn-shine group">
              Get Started Free
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Support
            </Link>
          </div>
        </Reveal>
        <div className="relative mx-auto grid w-full max-w-2xl grid-cols-2 gap-3 sm:gap-4 lg:block lg:max-w-none lg:pb-12 lg:pr-10">
          <div className="drift-up">
            <Photo name="maintenance" sizes="(min-width: 1024px) 34vw, 90vw" className="aspect-square w-full sm:aspect-[4/3] lg:aspect-[4/5] lg:max-h-[32rem]" />
          </div>
          <div className="lg:drift-down lg:absolute lg:bottom-0 lg:right-0 lg:w-1/2">
            <Photo name="it" sizes="(min-width: 1024px) 18vw, 45vw" className="aspect-square w-full border-[var(--bg-card)] sm:aspect-[4/3] lg:aspect-square lg:border-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
