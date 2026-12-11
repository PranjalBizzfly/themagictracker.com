import type { Metadata } from "next";
import { MessageCircleQuestion, ShieldCheck, EyeOff, BadgeCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { AmaForm } from "@/components/ama/AmaForm";
import { AmaBrowser } from "@/components/ama/AmaBrowser";
import { listPublished } from "@/lib/ama/store";
import { SITE_CONFIG } from "@/data/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ask Me Anything (AMA) | The Magic Tracker",
  description:
    "Have a question about asset tracking, maintenance, or how we work? Ask us anything and read answers to questions from the community.",
  alternates: { canonical: "/ama" },
  openGraph: { title: "Ask Me Anything (AMA) | The Magic Tracker", description: "Ask a question and read published answers.", url: "/ama", type: "website" },
};

export default async function AmaPage() {
  const initial = await listPublished({ pageSize: 10 });
  const schema = initial.items.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: initial.items.map((i) => ({
          "@type": "Question",
          name: i.question,
          acceptedAnswer: { "@type": "Answer", text: i.answer },
        })),
      }
    : null;

  return (
    <>
      {schema && <JsonLd data={schema} />}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Ask Me Anything (AMA)",
          url: `${SITE_CONFIG.domain}/ama`,
        }}
      />
      <section className="page-hero tex-grid section-y overflow-hidden border-b border-[var(--border-subtle)]">
        <div aria-hidden="true" className="aurora" />
        <div className="container-x relative z-10 grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          <div className="space-y-5 text-center lg:pt-6 lg:text-left">
            <span className="eyebrow-pill">
              <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
              Ask Me Anything
            </span>
            <h1 className="font-display ama-title text-balance text-[var(--text-primary)]">
              Ask Me <span className="ama-title-accent">Anything.</span>
            </h1>
            <p className="section-lead text-[var(--text-secondary)]">
              Curious about our knowledge, expertise, experiences or insights? Send a question. Selected questions are answered
              publicly so everyone can learn from them.
            </p>
            <ul className="mx-auto max-w-md space-y-3 text-left text-[15px] text-[var(--text-secondary)] lg:mx-0">
              <li className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-deep)]" aria-hidden="true" />
                Every question is reviewed first. Nothing goes live automatically.
              </li>
              <li className="flex gap-3">
                <EyeOff className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-deep)]" aria-hidden="true" />
                Ask anonymously: your name is not saved or shown.
              </li>
              <li className="flex gap-3">
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-deep)]" aria-hidden="true" />
                Your email stays private and is used only for follow-up.
              </li>
            </ul>
          </div>

          <div id="ask" className="scroll-mt-24 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-elevated)] sm:p-8">
            <h2 className="font-display card-h3 mb-5 text-[var(--text-primary)]">Submit your question</h2>
            <AmaForm />
          </div>
        </div>
      </section>

      <section id="answers" className="section-y scroll-mt-20">
        <div className="container-x">
          <div className="mx-auto max-w-[820px]">
            <div className="mb-6 space-y-2 text-center">
              <h2 className="font-display section-h2 text-[var(--text-primary)]">Answered Questions</h2>
              <p className="section-lead text-[var(--text-secondary)]">Browse what others have asked.</p>
            </div>
            <AmaBrowser initial={initial} />
          </div>
        </div>
      </section>
    </>
  );
}
