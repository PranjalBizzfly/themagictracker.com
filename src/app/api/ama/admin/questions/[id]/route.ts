import { AMA_CATEGORIES, AMA_STATUSES, type AmaCategory, type AmaStatus } from "@/lib/ama/types";
import { AmaError, deleteQuestions, publishQuestion, unpublishQuestion, updateQuestion, type AdminPatch } from "@/lib/ama/store";
import { fail, json, readJson, requireAdmin } from "@/lib/ama/http";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };
const ID_RE = /^[0-9a-f-]{36}$/;

/**
 * Body: any of { status, category, shortlisted, showName, answer, question } for edits,
 * or { action: "publish" | "unpublish" }.
 */
export async function PATCH(req: Request, { params }: Ctx) {
  const auth = await requireAdmin(req, true);
  if (typeof auth !== "string") return auth;
  try {
    const { id } = await params;
    if (!ID_RE.test(id)) throw new AmaError("Invalid id.", 400);
    const b = (await readJson(req)) as Record<string, unknown> | null;
    if (!b) throw new AmaError("Send the update as JSON.");
    if (b.action === "publish") return json({ question: await publishQuestion(id, auth) });
    if (b.action === "unpublish") return json({ question: await unpublishQuestion(id, auth) });
    const patch: AdminPatch = {};
    if ("status" in b) {
      if (!AMA_STATUSES.includes(b.status as AmaStatus)) throw new AmaError("Invalid status.");
      patch.status = b.status as AmaStatus;
    }
    if ("category" in b) {
      if (!AMA_CATEGORIES.includes(b.category as AmaCategory)) throw new AmaError("Invalid category.");
      patch.category = b.category as AmaCategory;
    }
    for (const k of ["shortlisted", "showName"] as const) {
      if (k in b) {
        if (typeof b[k] !== "boolean") throw new AmaError(`${k} must be true or false.`);
        patch[k] = b[k] as boolean;
      }
    }
    for (const k of ["answer", "question"] as const) {
      if (k in b) {
        if (typeof b[k] !== "string") throw new AmaError(`${k} must be text.`);
        patch[k] = b[k] as string;
      }
    }
    return json({ question: await updateQuestion(id, patch, auth) });
  } catch (err) {
    return fail(err);
  }
}

export async function DELETE(req: Request, { params }: Ctx) {
  const auth = await requireAdmin(req, true);
  if (typeof auth !== "string") return auth;
  try {
    const { id } = await params;
    if (!ID_RE.test(id)) throw new AmaError("Invalid id.", 400);
    if (!(await deleteQuestions([id]))) throw new AmaError("Question not found.", 404);
    return json({ ok: true });
  } catch (err) {
    return fail(err);
  }
}
