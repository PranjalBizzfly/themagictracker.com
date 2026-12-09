import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IntegrationsDirectory } from "@/components/IntegrationsDirectory";
import { JsonLd } from "@/components/JsonLd";
import { DIRECTORY } from "@/data/integrations-directory";
import { SITE_CONFIG } from "@/data/site";

const TITLE = "Integrations Directory";
const DESC = `Browse all ${DIRECTORY.length} documented ways The Magic Tracker connects: phone scanning, Excel and CSV, Gmail and SMTP email, HR sync, a REST API and more. Search by name, category or use.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/integrations" },
  openGraph: { title: `${TITLE} | ${SITE_CONFIG.name}`, description: DESC, url: "/integrations", type: "website" },
};

export default function IntegrationsPage() {
  return (
    <main className="container-x pb-24 pt-8 sm:pt-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
                { "@type": "ListItem", position: 2, name: TITLE, item: `${SITE_CONFIG.domain}/integrations` },
              ],
            },
            {
              "@type": "CollectionPage",
              name: TITLE,
              description: DESC,
              url: `${SITE_CONFIG.domain}/integrations`,
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: DIRECTORY.length,
                itemListElement: DIRECTORY.map((d, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: d.name,
                  url: `${SITE_CONFIG.domain}${d.href}`,
                })),
              },
            },
          ],
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Integrations" }]} />

      <header className="mb-10 max-w-3xl">
        <h1 className="font-display text-4xl font-bold leading-tight text-[var(--text-primary)] sm:text-5xl">The Magic Tracker Integrations</h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
          {DIRECTORY.length} documented integrations and connections: scan labels from any phone, move records through Excel and CSV,
          send reports from Gmail or your own mail server, sync HR changes, or build on the REST API.
        </p>
      </header>

      <IntegrationsDirectory />

    </main>
  );
}
