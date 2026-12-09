"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDownToLine,
  Braces,
  Coins,
  FileCheck,
  History,
  KeyRound,
  Mail,
  Pause,
  Play,
  Route,
  Sparkles,
  Users,
} from "lucide-react";

type Item = { icon: React.ComponentType<{ className?: string; "aria-hidden"?: "true" }>; name: string; href: string };

/* Each item has its own page and is not already one of the cards above. */
const ITEMS: Item[] = [
  { icon: Mail, name: "Gmail", href: "/integrations/gmail-email-integration" },
  { icon: Users, name: "HR & recruitment sync", href: "/integrations/hr-and-recruitment-integration" },
  { icon: KeyRound, name: "API keys", href: "/integrations/api-keys-and-scoped-access" },
  { icon: Braces, name: "Assets endpoint", href: "/integrations/assets-endpoint" },
  { icon: Route, name: "Email routing", href: "/integrations/organization-email-routing" },
  { icon: Coins, name: "Currency & locale", href: "/integrations/multi-currency-and-locale-settings" },
  { icon: Sparkles, name: "Optional AI (OpenAI)", href: "/integrations/optional-ai-features-openai" },
  { icon: History, name: "HR sync logs", href: "/integrations/hr-sync-logs-and-troubleshooting" },
  { icon: FileCheck, name: "Protected file access", href: "/integrations/protected-file-access" },
  { icon: ArrowDownToLine, name: "Data export", href: "/integrations/data-portability-and-backups" },
];

/* The second copy only fills the loop: hidden from screen readers and the tab order. */
function Copy({ items, duplicate = false }: { items: Item[]; duplicate?: boolean }) {
  return (
    <ul className="marquee-copy" aria-hidden={duplicate || undefined}>
      {items.map(({ icon: Icon, name, href }) => (
        <li key={name}>
          <Link
            href={href}
            tabIndex={duplicate ? -1 : undefined}
            // Keyboard focus stops the track, so bring the focused item into view.
            onFocus={(e) => {
              const link = e.currentTarget;
              if (link.matches(":focus-visible")) {
                requestAnimationFrame(() => link.scrollIntoView({ block: "nearest", inline: "center" }));
              }
            }}
            className="marquee-item flex min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] py-1.5 pl-1.5 pr-5 text-sm font-semibold text-[var(--text-primary)] focus-visible:-outline-offset-2"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-deep)]">
              <Icon aria-hidden="true" className="size-4" />
            </span>
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function IntegrationMarquee({ items = ITEMS, label = "More integrations and connections" }: { items?: Item[]; label?: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee" data-paused={paused || undefined}>
      <div
        className="marquee-viewport"
        role="group"
        aria-label={label}
      >
        <Copy items={items} />
        <Copy items={items} duplicate />
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="marquee-toggle mx-auto mt-2 flex min-h-10 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      >
        {paused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
        {paused ? "Resume Scrolling" : "Pause Scrolling"}
      </button>
    </div>
  );
}
