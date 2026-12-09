import { listAll } from "@/lib/ama/store";
import { fail, json, requireAdmin } from "@/lib/ama/http";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const auth = await requireAdmin(req, false);
  if (typeof auth !== "string") return auth;
  try {
    const u = new URL(req.url);
    const g = (k: string) => u.searchParams.get(k) || undefined;
    return json(
      await listAll({
        q: g("q"),
        category: g("category"),
        status: g("status"),
        shortlisted: u.searchParams.get("shortlisted") === "1",
        sort: g("sort") === "oldest" ? "oldest" : "newest",
        page: Number(g("page")) || 1,
        pageSize: Number(g("pageSize")) || 20,
      }),
    );
  } catch (err) {
    return fail(err);
  }
}
