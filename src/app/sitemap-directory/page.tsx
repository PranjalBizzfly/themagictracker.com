import React from "react";
import type { Metadata } from "next";
import { ALL_PAGES, CATEGORY_LIST } from "@/data/pages";
import { categoryLabel } from "@/data/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageDirectory, type DirectoryEntry } from "@/components/PageDirectory";

export const metadata: Metadata = {
  title: "Explore All Pages",
  description: "Browse every page of The Magic Tracker by section, or search for a page by name.",
  alternates: {
    canonical: "/sitemap-directory",
  },
};

export default function SitemapDirectoryPage() {
  const sections = Array.from(new Set(CATEGORY_LIST.map(categoryLabel)));
  const entries: DirectoryEntry[] = ALL_PAGES.map((p) => ({
    slug: p.slug,
    title: p.slug === "/" ? "Home" : p.title,
    section: categoryLabel(p.category),
  }));

  return (
    <>
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-section)] py-10 lg:py-14">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Explore All Pages" }]} />
          <div className="mt-10 max-w-3xl space-y-5">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              Directory
            </span>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl">
              Every Page, In One Place
            </h1>
            <p className="max-w-2xl text-lg text-[var(--text-secondary)]">
              {entries.length} pages across {sections.length} sections. Filter by section, or type to find a page by name.
            </p>
          </div>
        </div>
      </section>
      <section className="py-10 lg:py-14">
        <div className="container-x">
          <PageDirectory entries={entries} sections={sections} />
        </div>
      </section>
    </>
  );
}
