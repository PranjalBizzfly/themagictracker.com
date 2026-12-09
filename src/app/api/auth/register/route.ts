import { NextResponse } from "next/server";
import { validateRegister } from "@/lib/contact";

export const dynamic = "force-dynamic";

/** Re-checks signup details (including the phone number) with the shared validators. */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "Send the request as JSON." } }, { status: 400 });
  }
  const { errors, data } = validateRegister(body);
  if (!data) return NextResponse.json({ ok: false, errors }, { status: 400 });
  return NextResponse.json({ ok: true });
}
