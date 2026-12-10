import { NextResponse, after } from "next/server";
import { buildContactMessage, validateContact } from "@/lib/contact";
import { sendLeadToSalesforge } from "@/lib/salesforge/sender";
import { readTracking } from "@/lib/salesforge/tracking";

export const dynamic = "force-dynamic";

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

  const tracking = readTracking(body);
  const dial = data.dialCode ?? "";
  // The form sends the national number and the dial code separately; join them into one international number.
  const lead = { ...data, phone: `${dial}${data.phone}` };
  after(() => sendLeadToSalesforge("contact", lead, tracking));

  return NextResponse.json({ ok: true, message: buildContactMessage(data) });
}
