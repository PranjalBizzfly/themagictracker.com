import { NextResponse, after } from "next/server";
import { validateRegister } from "@/lib/contact";
import { getCountry } from "@/lib/countries";
import { readTracking } from "@/lib/salesforge/tracking";
import { sendLeadToSalesforge } from "@/lib/salesforge/sender";

export const dynamic = "force-dynamic";

const cap = (s: unknown) => (typeof s === "string" && s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "");

/** Re-checks signup details (including the phone number) with the shared validators, then sends the lead to Salesforge. */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "Send the request as JSON." } }, { status: 400 });
  }
  const { errors, data } = validateRegister(body);
  if (!data) return NextResponse.json({ ok: false, errors }, { status: 400 });

  const raw = body as Record<string, unknown>;
  // Never pass the password on: only the listed fields are sent.
  const lead = {
    fullName: data.fullName,
    email: data.email,
    phone: `${getCountry(data.country).dial}${data.phone}`,
    organization: data.organization,
    shortName: data.shortName,
    plan: cap(raw.plan),
    cycle: typeof raw.cycle === "string" ? raw.cycle : "",
  };
  after(() => sendLeadToSalesforge("signup", lead, readTracking(body)));
  return NextResponse.json({ ok: true });
}
