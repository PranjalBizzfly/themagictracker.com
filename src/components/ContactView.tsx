import React from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Download,
  LifeBuoy,
  MailOpen,
  PenLine,
  Send,
} from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import { ContactDesk } from "./ContactDesk";
import { JsonLd } from "./JsonLd";
import { Reveal } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";
import { FaqAccordion } from "./FaqAccordion";
import { ALL_PAGES } from "@/data/pages";

const STEPS = [
  { Icon: PenLine, title: "You Fill In The Form", text: "Choose a category, add a subject and describe what you need." },
  { Icon: ClipboardCheck, title: "Details Are Checked", text: "The form validates your entries in the browser as you type." },
  { Icon: MailOpen, title: "Your Email App Opens", text: "Select the button that appears to get a ready-written message." },
  { Icon: Send, title: "You Press Send", text: "Nothing is sent until you send it, so you can review or edit first." },
];

const FAQS: { q: string; a: string; link?: { href: string; label: string } }[] = [
  {
    q: "Do I Need An Account To Contact You?",
    a: "No. The form is open to everyone, including people who do not use The Magic Tracker yet.",
  },
  {
    q: "Why Does The Form Open My Email App?",
    a: "The form prepares your message and your own email app sends it. You keep a copy in your sent items, and nothing leaves until you press send.",
  },
  {
    q: "I Can't Sign In. What Should I Do?",
    a: "Start with password recovery. If that doesn't solve it, choose the Account category and tell us what happens when you try.",
    link: { href: "/forgot-password", label: "Reset Your Password" },
  },
  {
    q: "Can A Larger Organization Get A Tailored Plan?",
    a: "Yes. Choose the Billing category and describe your organization so we can put together a plan that fits.",
    link: { href: "/pricing", label: "Compare Plans" },
  },
  {
    q: "Is There A Free Plan?",
    a: "Yes. The Beginner plan is free and needs no credit card.",
    link: { href: "/signup", label: "See Sign-Up Options" },
  },
];

const SELF_HELP: Record<string, typeof LifeBuoy> = {
  "/support/support-categories-and-ticketing": LifeBuoy,
  "/support/android-app-installation-help": Download,
  "/support/browser-qr-scanning-compatibility": Camera,
};

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]";

/** The /contact page. It deliberately shows no email, phone or postal details. */
export function ContactView({ breadcrumbs }: { breadcrumbs: React.ComponentProps<typeof Breadcrumbs>["items"] }) {
  const related = ALL_PAGES.filter((p) => p.parent === "/contact" && p.slug !== "/contact");
  const guides = related.filter((p) => p.slug.startsWith("/support/"));
  const policies = related.filter((p) => !p.slug.startsWith("/support/"));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-section)]/60 pb-10 pt-6 lg:pb-16 lg:pt-10">
        <div className="aurora" aria-hidden="true" />
        <div className="relative z-10 container-x">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-4 grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <span className="eyebrow-pill stagger-rise w-fit" style={{ "--i": 0 } as React.CSSProperties}>
                <span className="eyebrow-dot" />
                Contact &amp; Support
              </span>
              <h1
                className="font-display stagger-rise text-balance text-4xl font-extrabold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-5xl xl:text-6xl"
                style={{ "--i": 1 } as React.CSSProperties}
              >
                Tell Us What You Need. <span className="text-gradient inline-block pb-1.5">We&apos;re Listening.</span>
              </h1>
              <p
                className="stagger-rise max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                Setup help, billing questions, ideas or something that isn&apos;t working: one guided form covers it all.
              </p>
              <div className="stagger-rise flex flex-col gap-3 sm:flex-row" style={{ "--i": 3 } as React.CSSProperties}>
                <a href="#contact-form" className={`btn-primary btn-shine group justify-center ${focusRing}`}>
                  Write Your Message
                  <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none" aria-hidden="true" />
                </a>
                <a href="#faq" className={`btn-secondary justify-center ${focusRing}`}>
                  Read Common Questions
                </a>
              </div>
            </div>

            {/* Illustration of a request being written. Sample content, decorative only. */}
            <div aria-hidden="true" className="hidden lg:col-span-6 lg:block">
              <div className="relative mx-auto max-w-md py-6">
                <div className="absolute -inset-4 -z-10 rounded-full bg-[image:var(--grad-brand)] opacity-20 blur-3xl" />
                <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--shadow-elevated)]">
                  <div className="flex items-center gap-1.5 border-b border-[var(--border-subtle)] px-4 py-3">
                    <span className="size-2.5 rounded-full bg-red-400" />
                    <span className="size-2.5 rounded-full bg-amber-400" />
                    <span className="size-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-medium text-[var(--text-muted)]">Support request · example</span>
                  </div>
                  <div className="space-y-3 p-5">
                    <div className="flex items-center justify-between rounded-xl bg-[var(--bg-section)] px-3.5 py-2.5 text-sm">
                      <span className="text-[var(--text-muted)]">Category</span>
                      <span className="rounded-full bg-[var(--accent-soft)] px-3 py-0.5 text-xs font-semibold text-[var(--accent-deep)]">
                        Technical Issue
                      </span>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Subject</p>
                      <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">QR label won&apos;t scan</p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Message</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        The camera opens in the browser, but the label on one of our laptops isn&apos;t recognised.
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-2 rounded-xl bg-[var(--acc-fill)] py-2.5 text-sm font-semibold text-[var(--acc-fill-fg)]">
                      <Send className="size-4" />
                      Prepare support message
                    </div>
                  </div>
                </div>
                <div
                  className="float-card absolute -left-2 top-0 flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-[var(--shadow-elevated)]"
                  style={{ "--float-dur": "7s" } as React.CSSProperties}
                >
                  <CheckCircle2 className="size-4 text-[var(--accent-deep)]" />
                  Details checked
                </div>
                <div
                  className="float-card absolute -right-2 bottom-0 flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-[var(--shadow-elevated)]"
                  style={{ "--float-dur": "7s", "--float-delay": "-3.5s" } as React.CSSProperties}
                >
                  <MailOpen className="size-4 text-[var(--brand-blue)]" />
                  Ready in your email app
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactDesk />

      {/* What happens when you submit */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="The Process" title="What Happens When You Submit">
            Four short steps, with you in control of the last one.
          </SectionHeading>
          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delayMs={i * 90} className="h-full">
                  <div className="relative h-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)]">
                    <span className="grid size-11 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-base font-bold text-[var(--text-primary)]">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-section)]/60 section-y">
        <div className="container-x">
          <SectionHeading eyebrow="FAQ" title="Common Questions" />
          <div className="mt-10">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      {/* Self-help and policies */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Self-Help" title="Find An Answer Yourself" />
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {guides.map((p) => {
              const Icon = SELF_HELP[p.slug] ?? LifeBuoy;
              return (
                <li key={p.slug}>
                  <Link
                    href={p.slug}
                    className={`tile-hover group flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] ${focusRing}`}
                  >
                    <Icon className="size-6 text-[var(--accent-deep)]" aria-hidden="true" />
                    <span className="mt-4 text-base font-bold text-[var(--text-primary)]">{p.title}</span>
                    <span className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">{p.purpose}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent-deep)]">
                      Read guide
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <nav aria-label="Policies and trust" className="mt-8 flex flex-wrap justify-center gap-2.5">
            {policies.map((p) => (
              <Link
                key={p.slug}
                href={p.slug}
                className={`rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] motion-reduce:transition-none ${focusRing}`}
              >
                {p.title}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="pb-10 lg:pb-16">
        <div className="container-x">
          <div className="relative isolate overflow-hidden page-hero rounded-3xl border border-[var(--border-subtle)] px-6 py-12 text-center sm:px-12 lg:py-16">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">Rather Try It First?</h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              Start on the free Beginner plan, import your spreadsheet and print your first QR labels.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/signup" className={`btn-primary btn-shine group justify-center ${focusRing}`}>
                Get Started Free
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className={`inline-flex items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)] motion-reduce:transition-none ${focusRing}`}
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
