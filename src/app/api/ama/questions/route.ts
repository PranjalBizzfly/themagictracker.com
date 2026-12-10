import { after } from "next/server";
import { readTracking } from "@/lib/salesforge/tracking";
import { sendLeadToSalesforge } from "@/lib/salesforge/sender";
import { clientIp, rateLimit, sameOrigin } from "@/lib/ama/security";
import { createQuestion } from "@/lib/ama/store";
import { validateSubmit } from "@/lib/ama/types";
import { fail, json, readJson } from "@/lib/ama/http";

export const dynamic = "force-dynamic";

const SUCCESS = "Thank you for your question! Your question has been submitted successfully. It will be reviewed before being published.";

/** Public submission. Always stored as pending; never published automatically. */
export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return json({ ok: false, error: "Cross-origin request blocked." }, 403);
    const ip = clientIp(req);
    const burst = rateLimit(`submit-burst:${ip}`, 1, 5_000);
    const hourly = rateLimit(`submit:${ip}`, 5, 60 * 60_000);
    if (!burst.ok || !hourly.ok) {
      const retry = Math.max(burst.retryAfter, hourly.retryAfter);
      return json({ ok: false, error: "You're submitting too quickly. Please wait a moment and try again." }, 429, { "Retry-After": String(retry) });
    }
    const body = (await readJson(req)) as Record<string, unknown> | null;
    if (!body) return json({ ok: false, error: "Send the question as JSON." }, 400);
    // Honeypot: bots fill hidden fields. Pretend success, store nothing.
    if (typeof body.website === "string" && body.website) return json({ ok: true, message: SUCCESS });
    const { errors, data } = validateSubmit(body);
    if (!data) return json({ ok: false, errors }, 400);
    await createQuestion(data);
    // No phone on this form: the lead lands in Salesforge's "needs review".
    after(() => sendLeadToSalesforge("ama-question", { ...data }, readTracking(body)));
    return json({ ok: true, message: SUCCESS }, 201);
  } catch (err) {
    return fail(err);
  }
}
