import "server-only";
import { NextResponse } from "next/server";
import { adminId, isAdmin, sameOrigin } from "./security";
import { AmaError } from "./store";

export const noStore = { "Cache-Control": "no-store" };
export const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  NextResponse.json(body, { status, headers: { ...noStore, ...headers } });

export async function readJson(req: Request): Promise<unknown | null> {
  if (!(req.headers.get("content-type") || "").includes("application/json")) return null;
  if (Number(req.headers.get("content-length") || 0) > 20_000) return null;
  try {
    const text = await req.text();
    return text.length > 20_000 ? null : JSON.parse(text);
  } catch {
    return null;
  }
}

/** Guard for admin routes: returns an error response, or the admin id. */
export async function requireAdmin(req: Request, mutating: boolean): Promise<NextResponse | string> {
  if (!(await isAdmin())) return json({ error: "Not authorised." }, 401);
  if (mutating && !sameOrigin(req)) return json({ error: "Cross-origin request blocked." }, 403);
  return adminId();
}

export function fail(err: unknown) {
  if (err instanceof AmaError) return json({ error: err.message }, err.status);
  console.error("[ama]", err);
  return json({ error: "Something went wrong. Please try again." }, 500);
}
