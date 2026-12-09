import { AMA_STATUSES, type AmaStatus } from "@/lib/ama/types";
import { AmaError, bulkUpdate, deleteQuestions } from "@/lib/ama/store";
import { fail, json, readJson, requireAdmin } from "@/lib/ama/http";

export const dynamic = "force-dynamic";

/** Body: { ids: string[], action: "shortlist" | "unshortlist" | "status" | "delete", status? } */
export async function POST(req: Request) {
  const auth = await requireAdmin(req, true);
  if (typeof auth !== "string") return auth;
  try {
    const b = (await readJson(req)) as { ids?: unknown; action?: unknown; status?: unknown } | null;
    const ids = Array.isArray(b?.ids) ? b.ids.filter((x): x is string => typeof x === "string" && /^[0-9a-f-]{36}$/.test(x)).slice(0, 200) : [];
    if (!b || !ids.length) throw new AmaError("Select at least one question.");
    switch (b.action) {
      case "shortlist":
        return json(await bulkUpdate(ids, { shortlisted: true }, auth));
      case "unshortlist":
        return json(await bulkUpdate(ids, { shortlisted: false }, auth));
      case "status":
        if (!AMA_STATUSES.includes(b.status as AmaStatus) || b.status === "published" || b.status === "answered") throw new AmaError("Invalid status for bulk update.");
        return json(await bulkUpdate(ids, { status: b.status as AmaStatus }, auth));
      case "delete":
        return json({ changed: await deleteQuestions(ids), skipped: 0 });
      default:
        throw new AmaError("Unknown action.");
    }
  } catch (err) {
    return fail(err);
  }
}
