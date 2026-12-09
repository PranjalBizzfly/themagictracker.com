import { NextResponse } from "next/server";
import { buildContactMessage, validateContact } from "@/lib/contact";

export const dynamic = "force-dynamic";

/**
 * Validates a contact request with the same rules the form uses.
 * No mail provider is configured, so delivery stays with the client (mailto).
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
  return NextResponse.json({ ok: true, message: buildContactMessage(data) });
}
