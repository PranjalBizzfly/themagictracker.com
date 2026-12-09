import { cookies } from "next/headers";
import { ADMIN_COOKIE, sameOrigin } from "@/lib/ama/security";
import { json } from "@/lib/ama/http";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "Cross-origin request blocked." }, 403);
  (await cookies()).delete(ADMIN_COOKIE);
  return json({ ok: true });
}
