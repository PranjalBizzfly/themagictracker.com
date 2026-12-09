import type { MetadataRoute } from "next";
import { ALL_PAGES } from "@/data/pages";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = ALL_PAGES.map((page) => ({
    url: `${SITE_CONFIG.domain}${page.slug === "/" ? "" : page.slug}`,
    lastModified: now,
    changeFrequency: page.slug === "/" ? "weekly" : "monthly",
    priority: page.slug === "/" ? 1.0 : page.slug === page.parent ? 0.85 : 0.7,
  }));
  entries.push({ url: `${SITE_CONFIG.domain}/ama`, lastModified: now, changeFrequency: "weekly", priority: 0.7 });
  return entries;
}
