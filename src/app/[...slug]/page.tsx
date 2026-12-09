import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { ALL_PAGES, PAGE_BY_SLUG } from "@/data/pages";
import { getRichPageContent } from "@/data/page-content";
import { HOMEPAGE_FAQS, SITE_CONFIG } from "@/data/site";
import { breadcrumbsFor, categoryLabel } from "@/data/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaSection } from "@/components/CtaSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactView } from "@/components/ContactView";
import { AndroidReleaseCard } from "@/components/AndroidReleaseCard";
import { AuthExperience } from "@/components/AuthExperience";
import { HeroMockup } from "@/components/hero-mockups";
import { LoginView, RegisterView } from "@/components/auth/AuthViews";
import { SignupPlanSelector } from "@/components/SignupPlanSelector";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/MotionPrimitives";
import { ComparisonTable } from "@/components/ComparisonTable";
import { OnThisPage } from "@/components/OnThisPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PAGES.filter((p) => p.slug !== "/").map((p) => ({
    slug: p.slug.slice(1).split("/"),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fullSlug = "/" + slug.join("/");
  const page = PAGE_BY_SLUG[fullSlug];
  if (!page) return {};

  return {
    title: page.title,
    description: page.metaDescription,
    alternates: {
      canonical: page.slug,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      url: `${SITE_CONFIG.domain}${page.slug}`,
      type: "article",
    },
  };
}

export default async function DynamicMagicTrackerPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const fullSlug = "/" + slug.join("/");
  const page = PAGE_BY_SLUG[fullSlug];

  if (!page) {
    notFound();
  }

  const rich = getRichPageContent(page);
  const relatedPages = page.relatedSlugs
    .map((s) => PAGE_BY_SLUG[s])
    .filter(Boolean);

  // Determine if this page is a category hub
  const categoryPages = ALL_PAGES.filter(
    (p) => p.category === page.category && p.slug !== page.slug
  );
  const isHub = page.slug === page.parent;

  const breadcrumbItems = breadcrumbsFor(page);
  const sections = [
    { id: "overview", label: "Overview" },
    { id: "capabilities", label: "Capabilities" },
    ...(rich.example ? [{ id: "example", label: "Example" }] : [{ id: "process", label: "How It Works" }]),
    ...(rich.prepare ? [{ id: "prepare", label: "What To Prepare" }] : []),
    { id: "questions", label: "Questions" },
    ...(relatedPages.length ? [{ id: "related", label: "Related" }] : []),
  ];
  // The glossary is not a category hub, so it lists its own term pages.
  const glossaryTerms =
    fullSlug === "/glossary" ? ALL_PAGES.filter((p) => p.slug.startsWith("/glossary/")) : [];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: b.label,
      ...(b.href ? { item: `${SITE_CONFIG.domain}${b.href === "/" ? "" : b.href}` } : {}),
    })),
  };

  const pageFaqs = fullSlug === "/faq" ? HOMEPAGE_FAQS : rich.faqs;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pageFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  if (fullSlug === "/contact") {
    return (
      <>
        <JsonLd data={breadcrumbSchema} />
        <ContactView breadcrumbs={breadcrumbItems} />
      </>
    );
  }

  if (fullSlug === "/signup") {
    return (
      <>
        <JsonLd data={breadcrumbSchema} />
        <section className="py-10 lg:py-14">
          <div className="container-x">
            <SignupPlanSelector />
          </div>
        </section>
      </>
    );
  }

  // Account creation now lives at /register; this URL keeps working for old links.
  if (fullSlug === "/signup/create-your-organization") {
    return <RegisterView />;
  }

  if (
    fullSlug === "/login" ||
    fullSlug === "/login/sign-in-another-way" ||
    fullSlug === "/forgot-password"
  ) {
    const authMode =
      fullSlug === "/login"
        ? "login"
        : fullSlug === "/login/sign-in-another-way"
        ? "another-way"
        : "forgot-password";

    if (authMode === "login") {
      return (
        <>
          <JsonLd data={breadcrumbSchema} />
          <LoginView />
        </>
      );
    }

    return (
      <>
        <JsonLd data={breadcrumbSchema} />
        <section className="py-12 lg:py-20">
          <div className="container-x">
            <AuthExperience mode={authMode} />
          </div>
        </section>
      </>
    );
  }

  const subtle = ["/privacy-policy", "/terms-of-service", "/cookie-and-storage-policy", "/pricing", "/the-magic-tracker-vs-spreadsheets-vs-cmms"].includes(fullSlug);

  return (
    <div className={subtle ? "motion-subtle" : undefined}>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      {/* Header / Hero Band */}
      <section className="page-hero tex-grid isolate overflow-hidden pt-6 pb-10 lg:pt-10 lg:pb-16">
        <div className="aurora" aria-hidden="true" />
        <div className="relative z-10 container-x">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow-pill stagger-rise" style={{ "--i": 0 } as React.CSSProperties}>
              <span className="eyebrow-dot" />
              {rich.eyebrow} · {categoryLabel(page.category)}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance break-words hyphens-auto text-[var(--text-primary)] leading-[1.06] stagger-rise" style={{ "--i": 1 } as React.CSSProperties}>
              {page.h1}
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed stagger-rise" style={{ "--i": 2 } as React.CSSProperties}>
              {rich.lead}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 stagger-rise" style={{ "--i": 3 } as React.CSSProperties}>
              <Link
                href="/signup"
                className="btn-primary btn-shine group"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:bg-[var(--bg-section)] text-[var(--text-primary)] text-sm font-semibold transition-[background-color,translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Ask A Question
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <HeroMockup page={page} content={rich} />
          </div>
          </div>
        </div>
      </section>

      {sections.length > 2 && <OnThisPage items={sections} />}

      {/* Specialized Interactive Sections for Key Routes */}
      {fullSlug === "/pricing" && (
        <section className="section-y border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <PricingSection />
            <Link
              href="/pricing/fair-price-guarantee"
              className="card-enterprise mt-8 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <span>
                <span className="block font-display text-lg font-bold text-[var(--text-primary)]">Fair Price Guarantee</span>
                <span className="block text-sm text-[var(--text-secondary)]">Paid plan pricing by country, using GDP per capita. Find your country and its tier.</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-deep)]">
                See country pricing <ArrowRight className="size-4" />
              </span>
            </Link>
          </div>
        </section>
      )}

      {(fullSlug === "/login" ||
        fullSlug === "/login/sign-in-another-way" ||
        fullSlug === "/forgot-password" ||
        fullSlug === "/signup/create-your-organization") && (
        <section className="section-y border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <AuthExperience
              mode={
                fullSlug === "/login"
                  ? "login"
                  : fullSlug === "/login/sign-in-another-way"
                  ? "another-way"
                  : fullSlug === "/forgot-password"
                  ? "forgot-password"
                  : "signup-create"
              }
            />
          </div>
        </section>
      )}

      {fullSlug === "/the-magic-tracker-vs-spreadsheets-vs-cmms" && (
        <section className="section-y border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <ComparisonTable />
          </div>
        </section>
      )}

      {fullSlug === "/get-the-android-field-app" && (
        <section className="section-y border-b border-[var(--border-subtle)]">
          <div className="container-x grid grid-cols-1 md:grid-cols-2 gap-6">
            <AndroidReleaseCard />
            <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-section)] space-y-3">
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Browser Installation Note
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Android will ask you to allow installs from your browser the first time. Turn on{" "}
                <strong className="text-[var(--text-primary)]">Allow from this source</strong> for your browser,
                then return to complete installation.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Hub Index Grid (when visiting a Category Hub) */}
      {isHub && categoryPages.length > 0 && (
        <section className="section-y border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                  All Pages In {categoryLabel(page.category)} ({categoryPages.length})
                </h2>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  Explore every topic in this section.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-muted)] text-xs font-semibold text-[var(--text-primary)]">
                <Layers className="w-3.5 h-3.5 text-[var(--accent-deep)]" />
                {categoryPages.length} pages
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryPages.map((child, idx) => (
                <Reveal key={child.slug} delayMs={(idx % 6) * 60} className="h-full">
                <Link
                  href={child.slug}
                  className="card-enterprise h-full p-5 flex flex-col justify-between group"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] transition-colors">
                      {child.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                      {child.purpose}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-deep)]">
                    Read page <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                  </span>
                </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {glossaryTerms.length > 0 && (
        <section className="section-y border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <Reveal variant="group" className="mb-8">
              <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                Browse Glossary Terms
              </h2>
            </Reveal>
            <Reveal as="ul" variant="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {glossaryTerms.map((term) => (
                <li key={term.slug}>
                  <Link href={term.slug} className="card-enterprise h-full p-5 flex flex-col justify-between group">
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] transition-colors">
                        {term.title}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">{term.purpose}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-deep)]">
                      Read definitions <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* Problem & Solution */}
      <section id="overview" className="section-y scroll-mt-28">
        <div className="container-x grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal className="h-full">
          <div className="h-full p-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-section)]/70 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              The challenge
            </span>
            <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
              {rich.problemTitle}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{rich.problemBody}</p>
          </div>
          </Reveal>
          <Reveal delayMs={120} className="h-full">
          <div className="h-full p-7 rounded-2xl border border-[var(--accent)]/30 bg-white space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-deep)]">
              The Magic Tracker approach
            </span>
            <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
              {rich.solutionTitle}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{rich.solutionBody}</p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* Verified Capabilities */}
      <section id="capabilities" className="sec-band section-y scroll-mt-28">
        <div className="container-x">
          <Reveal variant="group" className="mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              Verified Capabilities Included
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {rich.capabilities.map((cap, idx) => (
              <Reveal key={cap.title} delayMs={(idx % 4) * 80} className="h-full">
              <div className="h-full bg-white border border-[var(--border-subtle)] rounded-2xl p-6 flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                    {cap.detail}
                  </p>
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Worked example and benefits, on pages that have them */}
      {rich.example && (
        <section id="example" className="section-y scroll-mt-28">
          <div className="container-x grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal variant="group">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Illustrative example
              </p>
              <h2 className="font-display mt-1 mb-5 text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
                {rich.example.title}
              </h2>
              </Reveal>
              <Reveal as="ol" variant="stagger" className="space-y-3">
                {rich.example.steps.map((line, idx) => (
                  <li key={line} className="flex gap-3.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] font-mono text-sm font-bold text-[var(--accent-deep)]">
                      {idx + 1}
                    </span>
                    <p className="pt-1 text-[15px] leading-relaxed text-[var(--text-secondary)]">{line}</p>
                  </li>
                ))}
              </Reveal>
            </div>
            {rich.benefits && (
              <div className="self-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-section)] p-6 lg:col-span-5">
                <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
                  What This Changes Day To Day
                </h2>
                <Reveal as="ul" variant="stagger" className="mt-4 space-y-3">
                  {rich.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[var(--accent-deep)]" />
                      {benefit}
                    </li>
                  ))}
                </Reveal>
              </div>
            )}
          </div>
        </section>
      )}

      {rich.prepare && (
        <section id="prepare" className="section-y motion-subtle scroll-mt-28">
          <div className="container-x max-w-4xl">
            <Reveal variant="group" className="mb-6">
              <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
                What To Prepare
              </h2>
            </Reveal>
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[var(--bg-section)] text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  <tr>
                    <th scope="col" className="w-2/5 px-4 py-3 font-bold sm:px-6">Have Ready</th>
                    <th scope="col" className="px-4 py-3 font-bold sm:px-6">Why It Matters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {rich.prepare.map(([item, why]) => (
                    <tr key={item}>
                      <th scope="row" className="px-4 py-3.5 align-top font-semibold text-[var(--text-primary)] sm:px-6">{item}</th>
                      <td className="px-4 py-3.5 leading-relaxed text-[var(--text-secondary)] sm:px-6">{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* How It Works Steps: generic, so skipped where the page has its own example */}
      {!rich.example && (
        <section id="process" className="section-y scroll-mt-28">
          <div className="container-x">
            <Reveal variant="group" className="mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                How It Works In Practice
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {rich.steps.map((st, idx) => (
                <Reveal key={st.step} delayMs={idx * 120} className="h-full">
                <div className="h-full p-6 rounded-2xl border border-[var(--border-subtle)] bg-white space-y-2.5">
                  <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                    Step {st.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">{st.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{st.detail}</p>
                </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section id="questions" className="sec-band section-y motion-subtle scroll-mt-28">
        <div className="container-x max-w-3xl">
          <Reveal variant="group" className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] text-center">
              {fullSlug === "/faq" ? "All Frequently Asked Questions" : "Common Questions"}
            </h2>
          </Reveal>
          <FaqAccordion items={fullSlug === "/faq" ? HOMEPAGE_FAQS : rich.faqs} />
        </div>
      </section>

      {/* Related Pages */}
      {relatedPages.length > 0 && (
        <section id="related" className="section-y scroll-mt-28">
          <div className="container-x">
            <Reveal variant="group" className="mb-6">
              <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                Related Pages
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedPages.map((rel, idx) => (
                <Reveal key={rel.slug} delayMs={idx * 70} className="h-full">
                <Link
                  href={rel.slug}
                  className="card-enterprise h-full p-5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="text-[11px] font-semibold text-[var(--accent-deep)] mb-1">
                      {categoryLabel(rel.category)}
                    </div>
                    <h3 className="font-display text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-deep)]">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] group-hover:text-[var(--accent-deep)]">
                    Explore <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                  </span>
                </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection />
    </div>
  );
}
