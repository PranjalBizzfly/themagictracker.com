"use client";

import React, { useEffect, useState } from "react";
import { Download, Smartphone } from "lucide-react";
import { fetchAndroidRelease, type AndroidRelease } from "@/lib/api";

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

export function AndroidReleaseCard() {
  const [release, setRelease] = useState<AndroidRelease | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let active = true;
    fetchAndroidRelease().then((res) => {
      if (!active) return;
      setRelease(res);
      setChecked(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-white space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              The Magic Tracker Android App
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              {!checked
                ? "Checking for the latest build..."
                : release
                ? `Version ${release.versionName}${release.sizeBytes ? ` · ${formatBytes(release.sizeBytes)}` : ""}`
                : "Faster QR scanning and photo capture for field staff"}
            </p>
          </div>
        </div>
      </div>

      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        While any phone camera can scan QR labels in the browser with nothing to install, the
        Android app gives technicians and auditors faster batch scanning and direct condition photo
        capture.
      </p>

      {release?.downloadUrl ? (
        <a
          href={release.downloadUrl}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--acc-fill)] hover:bg-[var(--acc-fill-hover)] text-[var(--acc-fill-fg)] text-sm font-semibold transition-colors"
        >
          <Download className="w-4 h-4" />
          Download App ({release.versionName})
        </a>
      ) : (
        <a
          href="https://themagictracker.com/get-the-android-field-app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--acc-fill)] hover:bg-[var(--acc-fill-hover)] text-[var(--acc-fill-fg)] text-sm font-semibold transition-colors"
        >
          <Download className="w-4 h-4" />
          Open Official Android Download
        </a>
      )}
    </div>
  );
}
