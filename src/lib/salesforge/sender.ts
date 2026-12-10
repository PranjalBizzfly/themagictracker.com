import { createHmac, randomUUID } from "node:crypto";
import { SALESFORGE_FORMS, type SalesforgeFormDef } from "./forms.ts";
import { getSalesforgeSettings, type ListenerSettings, type SalesforgeSettings } from "./settings.ts";

/**
 * Sends a lead to a Salesforge inbound webhook. Never throws.
 *
 * LIMITS: retries are held in memory, so they are lost on a restart/deploy; on serverless the
 * whole retry window (~36 s + timeouts) may exceed the function time limit (lower `retries` or use a queue).
 * The "NOT delivered" log line contains the visitor's personal data: keep log access restricted.
 * Signing is done by hand with node:crypto (Standard Webhooks v1), so no extra dependency is needed.
 */
export interface LeadContext {
  page?: { url?: string; title?: string };
  utm?: Record<string, string | undefined>;
}
export interface SendOptions {
  retries?: number;
  timeoutMs?: number;
  delaysMs?: number[];
  fetch?: typeof fetch;
  settings?: SalesforgeSettings | (() => SalesforgeSettings);
  env?: Record<string, string | undefined>;
  logger?: Pick<Console, "warn" | "error" | "info">;
  forms?: Record<string, SalesforgeFormDef>;
  /** resend an already-built body unchanged */
  body?: Record<string, unknown>;
}
export interface SendResult {
  delivered: boolean;
  status: number;
  body: string;
  webhookId: string;
  formId: string;
  listener: string | null;
  fallback: boolean;
}

const LEAD_KEYS = new Set(["name", "first_name", "last_name", "phone", "email", "city", "state", "pincode", "language", "notes", "product", "external_id", "form", "page", "utm"]);
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"];
const SECRET_NAME = /pass|card|otp|token|secret|cvv|file/i;
const warned = new Set<string>();
const warnOnce = (log: SendOptions["logger"], key: string, msg: string) => {
  if (warned.has(key)) return;
  warned.add(key);
  (log ?? console).warn(msg);
};
export const resetWarnings = () => warned.clear();

const cut = (v: unknown, n = 200) => (typeof v === "string" || typeof v === "number" ? String(v).trim().slice(0, n) : "");

export function normalizePhone(raw: string, code?: string): string {
  let p = raw.replace(/[\s\-.()]/g, "");
  if (!p) return "";
  if (p.startsWith("+")) return p;
  if (p.startsWith("00")) return "+" + p.slice(2);
  if (code) {
    const cc = code.replace(/\D/g, "");
    if (p.startsWith("0")) p = p.slice(1);
    if (p.startsWith(cc) && p.length - cc.length >= 8) return "+" + p;
    return "+" + cc + p;
  }
  return p;
}

export function buildLeadBody(formId: string, def: SalesforgeFormDef, submitted: Record<string, unknown>, ctx: LeadContext = {}, countryCode?: string) {
  const out: Record<string, unknown> = {};
  for (const [key, theirs] of Object.entries(def.fields)) {
    const val = theirs ? cut(submitted[theirs], key === "notes" ? 4000 : 200) : "";
    if (val) out[key] = val;
  }
  if (typeof out.phone === "string") {
    const phone = normalizePhone(out.phone, countryCode);
    if (phone) out.phone = phone;
    else delete out.phone;
  }
  const dp = def.product as Record<string, unknown> | undefined;
  const product = !dp ? "" : "fixed" in dp ? cut(dp.fixed) : "field" in dp ? cut(submitted[dp.field as string]) : dp.fromPage ? cut(ctx.page?.title) : "";
  if (product) out.product = product;
  for (const x of def.extras ?? []) {
    if (SECRET_NAME.test(x)) continue;
    const val = cut(submitted[x]);
    if (val) out[LEAD_KEYS.has(x) ? `form_${x}` : x] = val;
  }
  out.external_id = randomUUID();
  out.form = { id: formId, name: def.name };
  if (ctx.page?.url) out.page = { url: cut(ctx.page.url, 2000), ...(ctx.page.title ? { title: cut(ctx.page.title) } : {}) };
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = cut(ctx.utm?.[k]);
    if (v) utm[k] = v;
  }
  if (Object.keys(utm).length) out.utm = utm;
  return out;
}

function pickListener(route: string | undefined, s: SalesforgeSettings, log: SendOptions["logger"]) {
  if (route && s.routes[route]?.url) return { name: route, l: s.routes[route], fallback: false };
  if (s.default.url) {
    if (route) warnOnce(log, `route:${route}`, `Salesforge: route ${route} has no URL, using the default listener.`);
    return { name: "default", l: s.default, fallback: Boolean(route) };
  }
  warnOnce(log, "nolistener", "Salesforge: no listener URL is configured; leads are not delivered.");
  return null;
}

function sign(secret: string, id: string, ts: number, body: string) {
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  return "v1," + createHmac("sha256", key).update(`${id}.${ts}.${body}`).digest("base64");
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const isRetry = (s: number) => s === 408 || s === 429 || s >= 500;

export async function sendLeadToSalesforge(formId: string, submitted: Record<string, unknown>, context: LeadContext = {}, options: SendOptions = {}): Promise<SendResult> {
  const log = options.logger ?? console;
  const forms = options.forms ?? SALESFORGE_FORMS;
  const result: SendResult = { delivered: false, status: 0, body: "", webhookId: "", formId, listener: null, fallback: false };
  try {
    const def = forms[formId];
    if (!def && !options.body) {
      log.error(`Salesforge: unknown form id "${formId}"`);
      return result;
    }
    const routeNames = [...new Set(Object.values(forms).map((f) => f.route).filter(Boolean) as string[])];
    const settings = typeof options.settings === "function" ? options.settings() : (options.settings ?? getSalesforgeSettings(options.env ?? process.env, routeNames));
    if (settings.disabledForms?.includes(formId)) return result;
    const route = settings.formRoutes && formId in settings.formRoutes ? settings.formRoutes[formId] || undefined : def?.route;
    const payload = options.body ?? buildLeadBody(formId, def, submitted, context, settings.defaultCountryCode);
    if (!options.body && !payload.phone) log.warn(`Salesforge: form ${formId} has no phone; lead will need review.`);
    const webhookId = `lead_${String(payload.external_id)}`;
    result.webhookId = webhookId;
    const body = JSON.stringify(payload);
    const picked = pickListener(route, settings, log);
    if (!picked) {
      notDelivered(log, result, body);
      return result;
    }
    result.listener = picked.name;
    result.fallback = picked.fallback;
    const { url, secret, token } = picked.l as ListenerSettings;
    const doFetch = options.fetch ?? fetch;
    const delays = options.delaysMs ?? [1000, 5000, 30000];
    const retries = options.retries ?? 3;
    for (let attempt = 0; attempt <= retries; attempt++) {
      const headers: Record<string, string> = { "content-type": "application/json", "webhook-id": webhookId };
      if (secret) {
        const ts = Math.floor(Date.now() / 1000);
        headers["webhook-timestamp"] = String(ts);
        headers["webhook-signature"] = sign(secret, webhookId, ts, body);
      } else if (token) headers.authorization = `Bearer ${token}`;
      let retry = false;
      try {
        const res = await doFetch(url!, { method: "POST", headers, body, signal: AbortSignal.timeout(options.timeoutMs ?? 10000) });
        result.status = res.status;
        result.body = (await res.text().catch(() => "")).slice(0, 2000);
        if ((res.status >= 200 && res.status < 300) || res.status === 409) {
          result.delivered = true;
          // Status only, never the body (it holds personal data). 409 = a lead with this phone already exists.
          log.info(`Salesforge lead delivered ${JSON.stringify({ formId, listener: result.listener, status: res.status, webhookId })}`);
          if (res.status === 202 && /"status"\s*:\s*"test"/.test(result.body)) log.info(`Salesforge lead ${webhookId} received in test mode`);
          if (res.status === 202 && /needs_review/.test(result.body)) log.warn(`Salesforge lead ${webhookId} needs review (name or phone missing)`);
          return result;
        }
        retry = isRetry(res.status);
      } catch (e) {
        result.status = 0;
        result.body = e instanceof Error ? e.message : "network error";
        retry = true;
      }
      if (!retry || attempt === retries) break;
      await sleep(delays[Math.min(attempt, delays.length - 1)] ?? 0);
    }
    notDelivered(log, result, body);
  } catch (e) {
    log.error(`Salesforge sender error: ${e instanceof Error ? e.message : String(e)}`);
  }
  return result;
}

function notDelivered(log: NonNullable<SendOptions["logger"]>, r: SendResult, body: string) {
  let parsed: unknown = body;
  try {
    parsed = JSON.parse(body);
  } catch {
    /* keep raw */
  }
  log.error("Salesforge lead NOT delivered " + JSON.stringify({ formId: r.formId, listener: r.listener, status: r.status, webhookId: r.webhookId, body: parsed }));
}
