import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="container-x max-w-xl text-center space-y-5">
        <span className="eyebrow-pill">404 · Page Not Found</span>
        <h1 className="font-display text-4xl font-extrabold text-[var(--text-primary)]">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="text-base text-[var(--text-secondary)]">
          The URL may have moved or does not exist. Use the full 300-page directory or return to
          the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="btn-primary"
          >
            <ArrowLeft className="w-4 h-4" />
            Back To Homepage
          </Link>
          <Link
            href="/sitemap-directory"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border-subtle)] hover:bg-[var(--bg-section)] text-[var(--text-primary)] text-sm font-semibold transition-colors"
          >
            <Search className="w-4 h-4" />
            Browse 300-Page Directory
          </Link>
        </div>
      </div>
    </section>
  );
}
