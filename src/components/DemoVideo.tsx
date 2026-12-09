import React from "react";
import { existsSync } from "node:fs";
import path from "node:path";
import { productDemo, type ProductDemo } from "@/data/media";

/** What still has to be supplied before the player may be shown. */
export function missingDemoAssets(demo: ProductDemo, exists: (file: string) => boolean): string[] {
  const missing = Object.values(demo.files).filter((file) => !exists(file));
  if (demo.transcript.length === 0) missing.push("transcript (src/data/media.ts)");
  return missing;
}

/** Native player: works with the keyboard and without JavaScript. */
export function DemoVideoPlayer({ demo }: { demo: ProductDemo }) {
  const url = (file: string) => `/videos/${file}`;

  return (
    <figure className="mx-auto mt-14 w-full max-w-[1100px]">
      <figcaption id="product-demo-title" className="font-display card-h3 mb-4 text-center text-[var(--text-primary)]">
        {demo.title}
      </figcaption>
      <video
        controls
        playsInline
        preload="none"
        width={demo.width}
        height={demo.height}
        poster={url(demo.files.poster)}
        aria-labelledby="product-demo-title"
        className="block h-auto w-full rounded-2xl border border-[var(--border-subtle)] bg-[#0a1d3c] shadow-[var(--shadow-elevated)]"
        style={{ aspectRatio: `${demo.width} / ${demo.height}` }}
      >
        <source src={url(demo.files.webm)} type="video/webm" />
        <source src={url(demo.files.mp4)} type="video/mp4" />
        <track kind="captions" src={url(demo.files.captions)} srcLang="en" label="English" default />
        Your browser cannot play this video. <a href={url(demo.files.mp4)}>Download The MP4</a>.
      </video>
      <details className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3">
        <summary className="cursor-pointer text-sm font-semibold text-[var(--text-primary)]">
          Read The Video Transcript
        </summary>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {demo.transcript.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
      </details>
    </figure>
  );
}

/**
 * Server component. The check runs when the page is built, so after adding the
 * files the site must be rebuilt. Renders nothing while anything is missing.
 */
export function DemoVideo() {
  const dir = path.join(process.cwd(), "public", "videos");
  const missing = missingDemoAssets(productDemo, (file) => existsSync(path.join(dir, file)));

  if (missing.length > 0) {
    // Stay quiet before any work has started; warn about a half-finished upload.
    if (missing.length <= Object.keys(productDemo.files).length) {
      console.warn(`Product demo video hidden. Still missing: ${missing.join(", ")}`);
    }
    return null;
  }

  return <DemoVideoPlayer demo={productDemo} />;
}
