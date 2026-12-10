// Usage: node --env-file-if-exists=.env.local scripts/salesforge-test-lead.ts --form <id> | --all | --resend <file>
import { readFileSync } from "node:fs";
import { randomInt } from "node:crypto";
import { SALESFORGE_FORMS } from "../src/lib/salesforge/forms.ts";
import { sendLeadToSalesforge, type SendResult } from "../src/lib/salesforge/sender.ts";
import { getSalesforgeSettings } from "../src/lib/salesforge/settings.ts";

const SITE = "themagictracker.com";
const args = process.argv.slice(2);
const opt = { retries: 0 };

function sampleFor(id: string) {
  const def = SALESFORGE_FORMS[id];
  const cc = getSalesforgeSettings().defaultCountryCode ?? "";
  const digits = Array.from({ length: 10 }, () => randomInt(0, 10)).join("");
  const f = def.fields;
  const v: Record<string, unknown> = {};
  if (f.name) v[f.name] = `Test Lead (${id})`;
  if (f.phone) v[f.phone] = cc + digits;
  if (f.email) v[f.email] = "test.lead@example.com";
  if (f.notes) v[f.notes] = `Test from ${SITE}`;
  for (const x of def.extras ?? []) v[x] = "test";
  const p = def.product;
  if (p && "field" in p) v[p.field] = p.options[0];
  return v;
}

const line = (r: SendResult) => `${r.formId} · ${r.listener ?? "none"} · ${r.status} · ${r.body}`;
const results: SendResult[] = [];

if (args[0] === "--resend" && args[1]) {
  const raw = JSON.parse(readFileSync(args[1], "utf8").replace(/^.*NOT delivered\s*/s, ""));
  const body = raw.body as Record<string, unknown>;
  const formId = (body.form as { id: string }).id;
  results.push(await sendLeadToSalesforge(formId, {}, {}, { ...opt, body }));
} else if (args[0] === "--form" && args[1] && SALESFORGE_FORMS[args[1]]) {
  results.push(await sendLeadToSalesforge(args[1], sampleFor(args[1]), { page: { url: `https://${SITE}/`, title: "Test" } }, opt));
} else if (args[0] === "--all") {
  for (const id of Object.keys(SALESFORGE_FORMS)) results.push(await sendLeadToSalesforge(id, sampleFor(id), {}, opt));
} else {
  console.error("Usage: --form <id> | --all | --resend <file>. Forms: " + Object.keys(SALESFORGE_FORMS).join(", "));
  process.exit(1);
}
for (const r of results) console.log(line(r));
process.exit(results.every((r) => r.delivered) ? 0 : 1);
