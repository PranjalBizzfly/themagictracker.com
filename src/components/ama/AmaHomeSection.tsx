import React from "react";
import Link from "next/link";
import { ArrowRight, EyeOff, MessageCircleQuestion, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

export function AmaHomeSection() {
  return (
    <section id="ama" className="section-y">
      <div className="container-x">
        <div className="page-hero relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] px-5 py-10 shadow-[var(--shadow-card-hover)] sm:px-10 lg:px-14 lg:py-14">
          <div aria-hidden="true" className="aurora" />
          <Reveal variant="group" className="relative z-10 mx-auto max-w-[760px] space-y-5 text-center">
            <span className="eyebrow-pill">
              <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
              Ask Me Anything
            </span>
            <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
              Have A Question? <span className="text-gradient">Ask Me Anything.</span>
            </h2>
            <p className="section-lead text-[var(--text-secondary)]">
              Send us your question about tracking assets, running maintenance or how we work. We read every one, and answer the best
              publicly so others can learn too.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/ama#ask" className="btn-primary btn-shine group min-h-12 w-full sm:w-auto">
                Ask Your Question
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
              </Link>
              <Link href="/ama#answers" className="btn-secondary min-h-12 w-full sm:w-auto">
                Read Answered Questions
              </Link>
            </div>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-[var(--text-primary)]">
              <li className="inline-flex items-center gap-1.5">
                <EyeOff className="h-4 w-4 text-[var(--accent-deep)]" aria-hidden="true" /> Anonymous option
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[var(--accent-deep)]" aria-hidden="true" /> Reviewed before publishing
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
