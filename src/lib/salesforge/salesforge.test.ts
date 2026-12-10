import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { SALESFORGE_FORMS } from "./forms.ts";
import { sendLeadToSalesforge, normalizePhone, resetWarnings } from "./sender.ts";

const SECRET = "whsec_" + Buffer.from("topsecret").toString("base64");
const quiet = () => {
  const lines: string[] = [];
  return { lines, logger: { warn: (m: string) => lines.push("W " + m), error: (m: string) => lines.push("E " + m), info: (m: string) => lines.push("I " + m) } };
};
const mockFetch = (statuses: number[]) => {
  const calls: { url: string; init: RequestInit }[] = [];
  const f = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    const s = statuses[Math.min(calls.length - 1, statuses.length - 1)];
    return new Response(s === 0 ? "" : '{"ok":true}', { status: s === 0 ? 201 : s });
  }) as unknown as typeof fetch;
  return { f, calls };
};
const fast = { timeoutMs: 500, delaysMs: [1, 1, 1] };
const submitted = { name: "Asha Rao", phone: "+919800000000", email: "a@b.co", message: "hello", subject: "Hi", category: "General", evil: "x" };
const forms = { ...SALESFORGE_FORMS, routed: { ...SALESFORGE_FORMS.contact, name: "Routed", route: "BOOKING", extras: ["email", "subject"] }, prod: { name: "P", fields: { name: "name", phone: "phone" }, product: { field: "course", options: ["A"] } }, fixed: { name: "F", fields: { name: "name", phone: "phone" }, product: { fixed: "Campus Visit" } } };
const hdr = (c: { init: RequestInit }) => c.init.headers as Record<string, string>;

test("every form builds the standard body and calls its listener once", async () => {
  for (const [id, def] of Object.entries(SALESFORGE_FORMS)) {
    const { f, calls } = mockFetch([201]);
    const values: Record<string, string> = { evil: "x" };
    const sample: Record<string, string> = { name: "Asha Rao", phone: "+919800000000", email: "a@b.co", notes: "hello" };
    for (const [k, theirs] of Object.entries(def.fields)) if (theirs) values[theirs] = sample[k];
    for (const x of def.extras ?? []) values[x] = "Hi";
    const r = await sendLeadToSalesforge(id, values, { page: { url: "https://x/y", title: "T" }, utm: { source: "g" } }, { ...fast, fetch: f, env: { SALESFORGE_INBOUND_URL: "https://sf/x" }, logger: quiet().logger });
    assert.equal(r.delivered, true);
    assert.equal(calls.length, 1);
    const body = JSON.parse(calls[0].init.body as string);
    assert.equal(body.name, "Asha Rao");
    if (def.fields.phone) assert.equal(body.phone, "+919800000000");
    if (def.fields.notes) assert.equal(body.notes, "hello");
    assert.equal(body.form.id, id);
    for (const x of def.extras ?? []) assert.equal(body[x], "Hi");
    assert.equal(body.evil, undefined);
    assert.deepEqual(body.utm, { source: "g" });
    assert.match(body.external_id, /^[0-9a-f-]{36}$/);
    assert.equal(hdr(calls[0])["webhook-id"], `lead_${body.external_id}`);
  }
});

test("products: fixed and field", async () => {
  const a = mockFetch([201]);
  await sendLeadToSalesforge("fixed", submitted, {}, { ...fast, fetch: a.f, forms, env: { SALESFORGE_INBOUND_URL: "https://sf/x" } });
  assert.equal(JSON.parse(a.calls[0].init.body as string).product, "Campus Visit");
  const b = mockFetch([201]);
  await sendLeadToSalesforge("prod", { ...submitted, course: "MBA" }, {}, { ...fast, fetch: b.f, forms, env: { SALESFORGE_INBOUND_URL: "https://sf/x" } });
  assert.equal(JSON.parse(b.calls[0].init.body as string).product, "MBA");
});

test("route uses its own URL and secret; clashing extra becomes form_email", async () => {
  const { f, calls } = mockFetch([201]);
  const r = await sendLeadToSalesforge("routed", submitted, {}, { ...fast, fetch: f, forms, env: { SALESFORGE_INBOUND_URL: "https://sf/def", SALESFORGE_INBOUND_SECRET: "whsec_" + Buffer.from("other").toString("base64"), SALESFORGE_INBOUND_URL_BOOKING: "https://sf/book", SALESFORGE_INBOUND_SECRET_BOOKING: SECRET } });
  assert.equal(r.listener, "BOOKING");
  assert.equal(calls[0].url, "https://sf/book");
  const h = hdr(calls[0]);
  const body = calls[0].init.body as string;
  const expected = "v1," + createHmac("sha256", Buffer.from("topsecret")).update(`${h["webhook-id"]}.${h["webhook-timestamp"]}.${body}`).digest("base64");
  assert.equal(h["webhook-signature"], expected);
  assert.equal(JSON.parse(body).form_email, "a@b.co");
});

test("route without URL falls back once with a warning; no URL at all logs NOT delivered", async () => {
  resetWarnings();
  const q = quiet();
  const { f, calls } = mockFetch([201]);
  const r = await sendLeadToSalesforge("routed", submitted, {}, { ...fast, fetch: f, forms, logger: q.logger, env: { SALESFORGE_INBOUND_URL: "https://sf/def" } });
  assert.equal(r.fallback, true);
  assert.equal(r.listener, "default");
  assert.equal(calls[0].url, "https://sf/def");
  assert.equal(q.lines.filter((l) => l.includes("route BOOKING")).length, 1);
  const q2 = quiet();
  const r2 = await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: f, logger: q2.logger, env: {} });
  assert.equal(r2.delivered, false);
  assert.ok(q2.lines.some((l) => l.includes("Salesforge lead NOT delivered") && l.includes('"formId":"contact"') && l.includes("Asha Rao")));
});

test("unknown form id sends nothing", async () => {
  const { f, calls } = mockFetch([201]);
  const q = quiet();
  await sendLeadToSalesforge("newsletter", submitted, {}, { ...fast, fetch: f, logger: q.logger, env: { SALESFORGE_INBOUND_URL: "https://sf/x" } });
  assert.equal(calls.length, 0);
});

test("bearer and signature headers", async () => {
  const a = mockFetch([201]);
  await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: a.f, env: { SALESFORGE_INBOUND_URL: "https://sf/x", SALESFORGE_INBOUND_TOKEN: "tok" } });
  assert.equal(hdr(a.calls[0]).authorization, "Bearer tok");
  assert.ok(hdr(a.calls[0])["webhook-id"]);
  assert.equal(hdr(a.calls[0])["webhook-signature"], undefined);
  const b = mockFetch([201]);
  await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: b.f, env: { SALESFORGE_INBOUND_URL: "https://sf/x", SALESFORGE_INBOUND_SECRET: SECRET, SALESFORGE_INBOUND_TOKEN: "tok" } });
  const h = hdr(b.calls[0]);
  assert.ok(h["webhook-timestamp"] && h["webhook-signature"]);
  assert.equal(h.authorization, undefined);
});

test("5xx retried with same webhook-id; 401 not retried and logged in full", async () => {
  const a = mockFetch([503, 503, 201]);
  const r = await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: a.f, env: { SALESFORGE_INBOUND_URL: "https://sf/x" } });
  assert.equal(r.delivered, true);
  assert.equal(a.calls.length, 3);
  assert.equal(new Set(a.calls.map((c) => hdr(c)["webhook-id"])).size, 1);
  const q = quiet();
  const b = mockFetch([401]);
  const r2 = await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: b.f, logger: q.logger, env: { SALESFORGE_INBOUND_URL: "https://sf/x" } });
  assert.equal(b.calls.length, 1);
  assert.equal(r2.delivered, false);
  assert.ok(q.lines.some((l) => l.includes("NOT delivered") && l.includes('"formId":"contact"') && l.includes("Asha Rao")));
});

test("409 counts as delivered; failing Salesforge never throws and was attempted", async () => {
  const a = mockFetch([409]);
  assert.equal((await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: a.f, env: { SALESFORGE_INBOUND_URL: "https://sf/x" } })).delivered, true);
  let n = 0;
  const boom = (async () => { n++; throw new Error("timeout"); }) as unknown as typeof fetch;
  const r = await sendLeadToSalesforge("contact", submitted, {}, { ...fast, retries: 1, fetch: boom, logger: quiet().logger, env: { SALESFORGE_INBOUND_URL: "https://sf/x" } });
  assert.equal(r.delivered, false);
  assert.equal(n, 2);
});

test("phone rules", () => {
  assert.equal(normalizePhone("098765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("0091 98765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("919876543210", "+91"), "+919876543210");
  assert.equal(normalizePhone("9876543210", "+91"), "+919876543210");
  assert.equal(normalizePhone("98765-43210"), "9876543210");
});
