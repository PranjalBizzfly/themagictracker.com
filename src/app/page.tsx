import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  QrCode,
  Wrench,
  TrendingDown,
  ShieldCheck,
  Lock,
  MessageCircleQuestion,
} from "lucide-react";
import { OverviewMockup } from "@/components/OverviewMockup";
import { LifecycleStackSection } from "@/components/LifecycleStackSection";
import { LifecycleStorySection } from "@/components/LifecycleStorySection";
import { BuiltForMovementSection } from "@/components/BuiltForMovementSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaSection } from "@/components/CtaSection";
import { AmaHomeSection } from "@/components/ama/AmaHomeSection";
import { DemoVideo } from "@/components/DemoVideo";
import { JsonLd } from "@/components/JsonLd";
import { IndustryShowcase, OperationsShowcase } from "@/components/HomeShowcases";
import { IntegrationHub } from "@/components/IntegrationHub";
import { IntegrationMarquee } from "@/components/IntegrationMarquee";
import { ComparisonTable } from "@/components/ComparisonTable";
import { ScanExperience } from "@/components/ScanExperience";
import { SecurityLayers } from "@/components/SecurityLayers";
import { AssetRecordSection, EverydayQuestionsSection } from "@/components/HomeExplainers";
import { CountUp, Reveal } from "@/components/MotionPrimitives";
import { HeroScene } from "@/components/HeroScene";
import { HeroAmbient } from "@/components/HeroAmbient";
import { Hero3D } from "@/components/Hero3D";
import { HeroStage3D } from "@/components/HeroStage3D";
import { Photo } from "@/components/Photo";
import { HomeProgress } from "@/components/HomeProgress";
import { ModuleTicker } from "@/components/ModuleTicker";
import { Magnetic, TimelineConnector } from "@/components/Interactive";
import { HOMEPAGE_FAQS, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "The Magic Tracker | Asset Tracking, Maintenance & Reporting",
  description:
    "Track equipment from purchase to write-off, schedule maintenance before it is due, and know who has what, with QR labels anyone can scan.",
  alternates: {
    canonical: "/",
  },
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create Your Organization",
    desc: "Sign up, then add your departments and locations.",
    href: "/guides/creating-your-organization",
  },
  {
    step: "02",
    title: "Add Your Assets",
    desc: "Import a spreadsheet or add assets one by one, and print QR labels.",
    href: "/guides/importing-your-first-spreadsheet",
  },
  {
    step: "03",
    title: "Assign And Track",
    desc: "Allocate assets to people and follow them through their lifecycle.",
    href: "/platform/asset-allocations",
  },
  {
    step: "04",
    title: "Maintain And Report",
    desc: "Schedule maintenance, handle repairs and export reports.",
    href: "/platform/preventive-maintenance",
  },
];

const SECURITY_PILLARS = [
  {
    title: "Separated By Organization",
    desc: "Every request is checked on our server against your organization, nobody sees another company's data.",
  },
  {
    title: "Hashed Passwords",
    desc: "Passwords are stored as one-way hashes, never in plain text.",
  },
  {
    title: "Role-Based Access",
    desc: "Admins, managers, staff, technicians and auditors each see what their role allows.",
  },
  {
    title: "Full Audit Trail",
    desc: "Every change is recorded with who made it and when.",
  },
  {
    title: "Encrypted Connections",
    desc: "The app and the API are served over HTTPS.",
  },
  {
    title: "Your Data, Exportable",
    desc: "Export your records to CSV or Excel whenever you need them.",
  },
];

export default function HomePage() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_CONFIG.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android",
    url: SITE_CONFIG.domain,
    description:
      "Every asset your organization owns, in one place. Track equipment from purchase to write-off, schedule maintenance before it is due, and know who has what, with QR labels anyone can scan.",
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
      email: SITE_CONFIG.supportEmail,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOMEPAGE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={orgSchema} />
      <JsonLd data={faqSchema} />
      <HomeProgress />
      {/* 1. HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-6 pb-9 lg:pt-10 lg:pb-20 hero-surface">
        <div className="aurora" aria-hidden="true" />
        <HeroAmbient />
        <Hero3D />
        <div className="relative z-10 container-x">
          <div className="mx-auto max-w-[82rem] space-y-5 text-center">
            <span className="eyebrow-pill stagger-rise" style={{ "--i": 0 } as React.CSSProperties}>
              <span className="eyebrow-dot" />
              Asset Tracking, Maintenance &amp; Reporting
            </span>

            <h1 className="font-display hero-h1 text-balance text-[var(--text-primary)]">
              {["Every", "Asset", "Your", "Organization", "Owns,"].map((word, i) => (
                <React.Fragment key={word}>
                  <span className="word-mask">
                    <span className="word-rise" style={{ "--i": i } as React.CSSProperties}>{word}</span>
                  </span>{" "}
                </React.Fragment>
              ))}
              <span className="word-mask">
                <span className="word-rise" style={{ "--i": 5 } as React.CSSProperties}>
                  <span className="text-gradient">In One Place.</span>
                </span>
              </span>
            </h1>

            <p className="hero-lead mx-auto text-[var(--text-secondary)] stagger-rise" style={{ "--i": 4 } as React.CSSProperties}>
              Track equipment from purchase to write-off, schedule maintenance before it is due, and
              know who has what, with QR labels anyone can scan.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 stagger-rise" style={{ "--i": 5 } as React.CSSProperties}>
              <Magnetic>
                <Link href="/signup" className="btn-primary btn-shine group">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
              <a href="#pricing" className="btn-secondary">
                See Pricing
              </a>
              <Magnetic>
                <Link href="/ama" className="btn-ask group">
                  <span className="btn-ask-icon" aria-hidden="true">
                    <MessageCircleQuestion className="size-4" />
                  </span>
                  Ask Me Anything
                  <ArrowRight aria-hidden="true" className="btn-ask-arrow size-4" />
                </Link>
              </Magnetic>
            </div>

            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 stagger-rise" style={{ "--i": 6 } as React.CSSProperties}>
              {[
                { icon: QrCode, label: "QR Labels" },
                { icon: Wrench, label: "Maintenance" },
                { icon: TrendingDown, label: "Depreciation" },
                { icon: ShieldCheck, label: "Role-Based Access" },
              ].map((chip) => (
                <li key={chip.label} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
                  <chip.icon className="w-4 h-4 text-[var(--accent-deep)]" />
                  {chip.label}
                </li>
              ))}
              <li className="text-sm text-[var(--text-muted)]">Free plan available · No credit card required</li>
            </ul>
          </div>

          {/* Layered stage: the product demo between two scenes from the work it supports. */}
          <HeroStage3D className="mt-8">
            <div className="hs3d-center col-span-2 min-w-0 xl:relative xl:z-10 xl:order-2 xl:col-span-1">
              <div className="mx-auto max-w-[46rem]">
                <HeroScene>
                  <OverviewMockup />
                </HeroScene>
              </div>
            </div>
            <div className="hs3d-photo hs3d-l xl:order-1 xl:-mr-6">
              <div className="drift-up">
                <Photo name="audit" priority caption="Check it on site" sizes="(min-width: 1280px) 25vw, 50vw" className="aspect-[4/5] sm:aspect-[4/3] xl:aspect-[3/4]" />
              </div>
            </div>
            <div className="hs3d-photo hs3d-r xl:order-3 xl:-ml-6">
              <div className="drift-down">
                <Photo name="scan" priority caption="Scan the label" sizes="(min-width: 1280px) 25vw, 50vw" className="aspect-[4/5] sm:aspect-[4/3] xl:aspect-[3/4]" />
              </div>
            </div>
          </HeroStage3D>
        </div>
      </section>

      {/* 2. CAPABILITY WASH */}
      <section className="stat-dock">
        <div className="container-x">
        <div className="depth-card grid grid-cols-2 lg:grid-cols-4 gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 text-center shadow-[var(--shadow-elevated)] sm:p-7 sm:text-left">
          {[
            { label: "Setup Time", value: "Same afternoon", sub: "Import CSV or Excel and start" },
            { label: "QR Scanning", value: "Any phone camera", sub: "Plus dedicated Android field app" },
            { label: "Platform Scope", value: "26+ modules", count: 26, countSuffix: "+ modules", sub: "Register to depreciation & audits" },
            { label: "Beginner Plan", value: "Free forever", sub: "No contract or credit card" },
          ].map((stat, idx) => (
            <Reveal key={stat.label} delayMs={idx * 60} className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {stat.label}
              </div>
              <div className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                {"count" in stat && stat.count ? (
                  <CountUp end={stat.count} suffix={stat.countSuffix} durationMs={900} />
                ) : (
                  stat.value
                )}
              </div>
              <div className="text-sm text-[var(--text-secondary)]">{stat.sub}</div>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      <div className="border-b border-[var(--border-subtle)] pb-2 pt-8">
        <ModuleTicker />
      </div>

      <AssetRecordSection />

      {/* 3. STICKY STACKING LIFECYCLE SECTION ("Everything an asset goes through") */}
      <LifecycleStackSection />

      {/* 4. SCROLLYTELLING LIFECYCLE / OPERATIONS / WORKFLOW */}
      <LifecycleStorySection />

      {/* 5. BUILT FOR MOVEMENT BENTO */}
      <BuiltForMovementSection />

      <OperationsShowcase />

      {/* Interactive QR scan walkthrough */}
      <section id="qr-scanning" className="surface-tint section-y">
        <div className="container-x">
          <Reveal variant="group" className="text-center max-w-[760px] mx-auto mb-8 space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              QR Scanning
            </span>
            <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
              From A Printed Label To The Asset Record
            </h2>
            <p className="section-lead text-[var(--text-secondary)]">
              Try the walkthrough, or point your own camera at the label.
            </p>
          </Reveal>
          <ScanExperience />
        </div>
      </section>

      {/* 5. HOW IT WORKS — centred step timeline */}
      <section id="how-it-works" className="section-y">
        <div className="container-x">
          <Reveal variant="group" className="text-center max-w-[720px] mx-auto mb-8 space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              How It Works
            </span>
            <h2 className="font-display section-h2 text-[var(--text-primary)]">
              Set Up In An Afternoon
            </h2>
            <p className="section-lead text-[var(--text-secondary)]">
              Most organizations are tracking assets the same day.
            </p>
          </Reveal>

          <div className="relative">
            <span aria-hidden="true" className="flow-light z-20 hidden lg:block" />
            <TimelineConnector className="absolute left-[12.5%] right-[12.5%] top-[1.6875rem] hidden lg:block" />
            <ol className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 sm:gap-y-10">
              {HOW_IT_WORKS.map((item, idx) => (
                <li key={item.step}>
                  <Reveal delayMs={idx * 60} className="h-full">
                    <Link
                      href={item.href}
                      className="group flex h-full gap-4 rounded-2xl py-2 sm:flex-col sm:items-center sm:text-center sm:px-3 sm:py-0"
                    >
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[image:var(--grad-brand)] font-mono text-base font-bold text-white ring-8 ring-[var(--bg-main)] transition-transform duration-200 group-hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                        <span className="sr-only">Step </span>
                        {item.step}
                      </span>
                      <span className="block space-y-2">
                        <h3 className="font-display card-h3 text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] transition-colors">
                          {item.title}
                        </h3>
                        <span className="block text-[15px] text-[var(--text-secondary)] leading-relaxed sm:max-w-[17rem] sm:mx-auto">
                          {item.desc}
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Hidden until the real recording is added (docs/product-demo-video.md). */}
          <DemoVideo />
        </div>
      </section>

      <IndustryShowcase />

      <EverydayQuestionsSection />

      {/* 7. INTEGRATIONS & CONNECTIVITY — centred, one connected panel */}
      <section className="surface-tint section-y">
        <div className="container-x">
          <Reveal variant="group" className="text-center max-w-[900px] mx-auto mb-8 space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              Connectivity
            </span>
            <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
              QR Scanning, Spreadsheets, Email &amp; REST API
            </h2>
          </Reveal>

          <IntegrationHub />

          <div className="mt-6">
            <IntegrationMarquee />
          </div>

          <div className="mt-2 text-center">
            <Link href="/integrations" className="text-sm font-semibold text-[var(--accent-deep)] link-underline inline-flex items-center gap-1 py-2">
              Explore All 25 Integration Pages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. SECURITY & DATA PROTECTION — feature panel */}
      <section className="section-y">
        <div className="container-x">
          <div className="page-hero rounded-3xl border border-[var(--border-subtle)] shadow-[var(--shadow-card-hover)] px-5 py-8 sm:px-10 lg:px-14 lg:py-12">
            <Reveal variant="group" className="text-center max-w-[900px] mx-auto space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--accent-deep)]">
                <Lock className="w-3.5 h-3.5" />
                Security &amp; Privacy
              </span>
              <h2 className="font-display section-h2 text-[var(--text-primary)]">
                Organization-Isolated By Design
              </h2>
              <p className="section-lead max-w-[720px] mx-auto text-[var(--text-secondary)]">
                Your organization&apos;s data is only ever served to members of your organization,
                checked on our server for every request.
              </p>
            </Reveal>

            <SecurityLayers />

            <Reveal variant="stagger" className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
              {SECURITY_PILLARS.map((sec) => (
                <div key={sec.title} className="h-full border-t border-[var(--border-subtle)] pt-5 space-y-2">
                    <h3 className="font-display card-h4 text-[var(--text-primary)] flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 shrink-0 text-[var(--accent-deep)]" />
                      {sec.title}
                    </h3>
                    <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">{sec.desc}</p>
                </div>
              ))}
            </Reveal>

            <div className="mt-8 text-center">
              <Link
                href="/security"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[var(--accent-deep)] link-underline"
              >
                Read Security Architecture <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. COMPARISON MATRIX */}
      <section id="comparison" className="tex-grid section-y motion-subtle">
        <div className="container-x">
          <Reveal variant="group" className="text-center max-w-[760px] mx-auto mb-8 space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              Comparison
            </span>
            <h2 className="font-display section-h2 text-[var(--text-primary)]">
              Better Than A Spreadsheet, Lighter Than A CMMS
            </h2>
            <p className="section-lead text-[var(--text-secondary)]">
              Spreadsheets cost nothing but remember nothing. Maintenance suites do everything but
              take months to roll out. We sit in between.
            </p>
          </Reveal>

          <Reveal>
            <ComparisonTable />
          </Reveal>
        </div>
      </section>

      {/* 10. PRICING */}
      <section id="pricing" className="section-y motion-subtle">
        <div className="container-x">
          <Reveal variant="group" className="text-center max-w-[720px] mx-auto mb-8 space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              Pricing
            </span>
            <h2 className="font-display section-h2 text-[var(--text-primary)]">
              Simple Plans That Grow With You
            </h2>
            <p className="section-lead text-[var(--text-secondary)]">
              Start free. Upgrade when you need more assets, more people or more features.
            </p>
          </Reveal>

          <PricingSection />
        </div>
      </section>

      {/* 11. FAQ */}
      <section id="faq" className="surface-tint section-y motion-subtle">
        <div className="container-x">
          <div className="max-w-[780px] mx-auto">
            <Reveal variant="group" className="text-center mb-8 space-y-3">
              <span className="eyebrow-pill">
                <span className="eyebrow-dot" />
                FAQ
              </span>
              <h2 className="font-display section-h2 text-[var(--text-primary)]">
                Frequently Asked Questions
              </h2>
              <p className="section-lead text-[var(--text-secondary)]">
                Can&apos;t find what you&apos;re looking for?{" "}
                <Link href="/contact" className="font-semibold text-[var(--accent-deep)] link-underline">
                  Contact our support team
                </Link>
                .
              </p>
            </Reveal>

            <Reveal delayMs={60}>
              <FaqAccordion items={HOMEPAGE_FAQS} />
            </Reveal>
          </div>
        </div>
      </section>

      <AmaHomeSection />

      {/* 12. FINAL CTA */}
      <CtaSection />
    </>
  );
}
