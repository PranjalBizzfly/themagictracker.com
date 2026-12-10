import { NextResponse, after } from "next/server";
import { buildContactMessage, validateContact } from "@/lib/contact";
import { sendLeadToSalesforge, type LeadContext } from "@/lib/salesforge/sender";

export const dynamic = "force-dynamic";

function trackingOf(body: unknown): LeadContext {
  const t = (body as { tracking?: LeadContext } | null)?.tracking;
  if (!t || typeof t !== "object") return {};
  return { page: t.page && typeof t.page === "object" ? t.page : undefined, utm: t.utm && typeof t.utm === "object" ? t.utm : undefined };
}

/**
 * Validates a contact request with the same rules the form uses, then sends it to Salesforge
 * in the background (after the response, so the visitor never waits).
 * No mail provider is configured, so delivery by email stays with the client (mailto).
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "Send the request as JSON." } }, { status: 400 });
  }
  const { errors, data } = validateContact(body);
  if (!data) return NextResponse.json({ ok: false, errors }, { status: 400 });

  const tracking = trackingOf(body);
  const dial = data.dialCode ?? "";
  // The form sends the national number and the dial code separately; join them into one international number.
  const lead = { ...data, phone: `${dial}${data.phone}` };
  after(() => sendLeadToSalesforge("contact", lead, tracking));

  return NextResponse.json({ ok: true, message: buildContactMessage(data) });
}
