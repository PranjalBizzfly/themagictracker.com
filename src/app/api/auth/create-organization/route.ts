import { NextResponse, after } from "next/server";
import { getCountry } from "@/lib/countries";
import { validatePhone } from "@/lib/phone";
import { validateEmail, validateName } from "@/lib/validation";
import { readTracking } from "@/lib/salesforge/tracking";
import { sendLeadToSalesforge } from "@/lib/salesforge/sender";

export const dynamic = "force-dynamic";

/**
 * "Create your organization" form: the workspace is created in the app, so this route only
 * re-checks the contact details and sends the lead to Salesforge in the background.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const v = {
    adminName: str("adminName"),
    email: str("email"),
    phoneCountry: str("phoneCountry"),
    phone: str("phone"),
    orgName: str("orgName"),
    orgShortName: str("orgShortName"),
    industry: str("industry"),
    country: str("country"),
    plan: str("plan"),
    cycle: str("cycle"),
  };
  if (validateName(v.adminName) || validateEmail(v.email, "email") || validatePhone(v.phoneCountry, v.phone)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const plan = v.plan ? v.plan.charAt(0).toUpperCase() + v.plan.slice(1).toLowerCase() : "";
  const lead = { ...v, plan, phone: `${getCountry(v.phoneCountry).dial}${v.phone}` };
  after(() => sendLeadToSalesforge("create-organization", lead, readTracking(body)));
  return NextResponse.json({ ok: true });
}
