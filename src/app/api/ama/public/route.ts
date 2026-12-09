import { NextResponse } from "next/server";
import { listPublished } from "@/lib/ama/store";
import { fail } from "@/lib/ama/http";

export const dynamic = "force-dynamic";

/** Published questions only (see listPublished). */
export async function GET(req: Request) {
  try {
    const u = new URL(req.url);
    const data = await listPublished({
      q: u.searchParams.get("q") ?? "",
      category: u.searchParams.get("category") ?? "",
      page: Number(u.searchParams.get("page")) || 1,
      pageSize: Number(u.searchParams.get("pageSize")) || 10,
    });
    return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return fail(err);
  }
}
