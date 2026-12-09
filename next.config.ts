import type { NextConfig } from "next";
import redirectMap from "./src/data/redirects.json";

/*
 * Every URL a page used to have points straight at its current URL (one hop,
 * no chains). The map is src/data/redirects.json: old path to new path.
 */
const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(redirectMap as Record<string, string>).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
