import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminEnabled, checkPassword, clientIp, makeSessionToken, rateLimit, sameOrigin } from "@/lib/ama/security";
import { json, readJson } from "@/lib/ama/http";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "Cross-origin request blocked." }, 403);
  if (!adminEnabled()) return json({ error: "Admin access is not configured on this server." }, 503);
  const rl = rateLimit(`admin-login:${clientIp(req)}`, 5, 15 * 60_000);
  if (!rl.ok) return json({ error: "Too many attempts. Try again later." }, 429, { "Retry-After": String(rl.retryAfter) });
  const body = (await readJson(req)) as { password?: unknown } | null;
  const pw = typeof body?.password === "string" ? body.password.slice(0, 200) : "";
  if (!checkPassword(pw)) return json({ error: "Incorrect password." }, 401);
  const { token, maxAge } = makeSessionToken();
  (await cookies()).set(ADMIN_COOKIE, token, { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge });
  return json({ ok: true });
}
