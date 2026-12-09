import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/* Admin session: HMAC-signed, httpOnly, SameSite=Strict cookie. Fails closed when no password is configured. */

export const ADMIN_COOKIE = "tmt_ama_admin";
const SESSION_MS = 8 * 60 * 60 * 1000;

const password = () => process.env.AMA_ADMIN_PASSWORD || "";
export const adminEnabled = () => password().length >= 12;
export const adminId = () => (process.env.AMA_ADMIN_ID || "admin").slice(0, 60);

const secret = () => process.env.AMA_SESSION_SECRET || createHash("sha256").update(`ama-session:${password()}`).digest("hex");
const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

const digest = (s: string) => createHash("sha256").update(s).digest();
export function checkPassword(input: string): boolean {
  if (!adminEnabled()) return false;
  return timingSafeEqual(digest(input), digest(password()));
}

export function makeSessionToken(): { token: string; maxAge: number } {
  const exp = Date.now() + SESSION_MS;
  const payload = `${adminId()}.${exp}`;
  return { token: `${payload}.${sign(payload)}`, maxAge: SESSION_MS / 1000 };
}

function verify(token: string | undefined): boolean {
  if (!token || !adminEnabled()) return false;
  const i = token.lastIndexOf(".");
  if (i < 1) return false;
  const payload = token.slice(0, i);
  const sig = token.slice(i + 1);
  const expected = sign(payload);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  const exp = Number(payload.split(".").pop());
  return Number.isFinite(exp) && exp > Date.now();
}

export async function isAdmin(): Promise<boolean> {
  return verify((await cookies()).get(ADMIN_COOKIE)?.value);
}

/** Same-origin check for state-changing requests (defence in depth on top of SameSite=Strict). */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") || req.headers.get("host"));
  } catch {
    return false;
  }
}

export function clientIp(req: Request): string {
  return (req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim().slice(0, 64);
}

/* In-memory sliding-window limiter (per server instance). */
const gl = globalThis as unknown as { __amaHits?: Map<string, number[]> };
const hits = (gl.__amaHits ??= new Map<string, number[]>());
export function rateLimit(key: string, max: number, windowMs: number): { ok: boolean; retryAfter: number } {
  const t = Date.now();
  const recent = (hits.get(key) ?? []).filter((x) => t - x < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return { ok: false, retryAfter: Math.ceil((windowMs - (t - recent[0])) / 1000) };
  }
  recent.push(t);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((x) => t - x < windowMs)) hits.delete(k);
  return { ok: true, retryAfter: 0 };
}
