import React from "react";
import type { PageEntry } from "@/data/pages";
import type { RichPageContent } from "@/data/page-content";
import { makeCtx, type Ctx } from "./kit";
import { pickTemplate, type TemplateName } from "./select";
import {
  AssetRegister, QrSheet, Handover, ApprovalChain, MaintCalendar, RepairKanban, StockGauges,
  AuditChecklist, DepreciationChart, Lifecycle, Dashboard, Register2Files, Transfer,
} from "./t-assets";
import {
  ReportBuilder, Timeline, Permissions, OrgTree, ImportMap, ApiConsole, IntegrationHub,
  EmailSettings, MobileApp, Backup, SettingsPanel,
} from "./t-ops";
import {
  PricingCards, CompareTable, SecurityLayers, GlossaryCard, FaqChat, Ticket, ReportForm,
  LegalDoc, Directory, DealBanner, NewsCards,
} from "./t-site";

const TEMPLATES: Record<TemplateName, React.ComponentType<{ c: Ctx }>> = {
  register: AssetRegister, qr: QrSheet, handover: Handover, approvals: ApprovalChain,
  calendar: MaintCalendar, kanban: RepairKanban, gauges: StockGauges, audit: AuditChecklist,
  depreciation: DepreciationChart, lifecycle: Lifecycle, dashboard: Dashboard, files: Register2Files,
  transfer: Transfer, report: ReportBuilder, timeline: Timeline, permissions: Permissions,
  tree: OrgTree, import: ImportMap, api: ApiConsole, hub: IntegrationHub, email: EmailSettings,
  mobile: MobileApp, backup: Backup, settings: SettingsPanel, pricing: PricingCards,
  compare: CompareTable, security: SecurityLayers, glossary: GlossaryCard, faq: FaqChat,
  ticket: Ticket, form: ReportForm, legal: LegalDoc, directory: Directory, deal: DealBanner,
  news: NewsCards,
};

/**
 * Decorative sample mockup for a page hero. The template comes from the slug (see select.ts);
 * labels, numbers, accent colour and layout variant come from the page content and a hash of the slug.
 */
export function HeroMockup({ page, content }: { page: PageEntry; content: RichPageContent }) {
  const { name } = pickTemplate(page.slug);
  const c = makeCtx(
    page.slug,
    page.title.split(/\s[|–—-]\s/)[0] || page.title,
    content.capabilities.map((x) => x.title),
    content.steps.map((x) => x.title),
  );
  const T = TEMPLATES[name];
  return <T c={c} />;
}
