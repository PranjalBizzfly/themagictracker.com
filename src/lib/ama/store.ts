import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import {
  AMA_CATEGORIES,
  AMA_STATUSES,
  LIMITS,
  STATUS_TRANSITIONS,
  cleanText,
  displayAuthor,
  type AmaCategory,
  type AmaQuestion,
  type AmaStatus,
  type PublicAmaPage,
  type SubmitPayload,
} from "./types";

/**
 * File-backed repository. The repo has no database, so this keeps AMA data in one JSON
 * file (AMA_DATA_FILE, default ./.data/ama.json). Every function here is the whole data
 * layer: swapping to Postgres means re-implementing this file only.
 * Writes are serialised and atomic (temp file + rename).
 */
const FILE = process.env.AMA_DATA_FILE || path.join(process.cwd(), ".data", "ama.json");

interface DbShape {
  version: 1;
  questions: AmaQuestion[];
}

/* Process-wide singleton: Next may bundle this module separately per route, so state lives on globalThis. */
const g = globalThis as unknown as { __amaState?: { cache: DbShape | null; chain: Promise<unknown> } };
const state = (g.__amaState ??= { cache: null, chain: Promise.resolve() });

async function load(): Promise<DbShape> {
  if (state.cache) return state.cache;
  try {
    const parsed = JSON.parse(await fs.readFile(FILE, "utf8")) as DbShape;
    state.cache = Array.isArray(parsed.questions) ? parsed : { version: 1, questions: [] };
  } catch {
    state.cache = { version: 1, questions: [] };
  }
  return state.cache;
}

async function persist(db: DbShape) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

/** Runs a mutation exclusively; the mutator edits `db` and returns a result. Rolled back on throw. */
function mutate<T>(fn: (db: DbShape) => T): Promise<T> {
  const run = state.chain.then(async () => {
    const db = await load();
    const snapshot = JSON.stringify(db);
    try {
      const result = fn(db);
      await persist(db);
      return result;
    } catch (err) {
      state.cache = JSON.parse(snapshot) as DbShape;
      throw err;
    }
  });
  state.chain = run.catch(() => undefined);
  return run;
}

const now = () => new Date().toISOString();
const sameText = (a: string, b: string) => a.toLowerCase().replace(/\s+/g, " ") === b.toLowerCase().replace(/\s+/g, " ");

export class AmaError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

/* Public API */

export async function createQuestion(p: SubmitPayload): Promise<{ duplicate: boolean }> {
  return mutate((db) => {
    const dup = db.questions.some((q) => sameText(q.question, p.question) && Date.now() - Date.parse(q.createdAt) < 7 * 864e5);
    if (dup) return { duplicate: true };
    const t = now();
    db.questions.push({
      id: randomUUID(),
      question: p.question,
      name: p.anonymous ? "" : p.name,
      email: p.email,
      anonymous: p.anonymous,
      category: p.category,
      answer: "",
      publishedAnswer: "",
      status: "pending",
      shortlisted: false,
      published: false,
      showName: false,
      createdAt: t,
      updatedAt: t,
      publishedAt: null,
      adminId: null,
    });
    return { duplicate: false };
  });
}

export interface PublicQuery {
  q?: string;
  category?: string;
  page?: number;
  pageSize?: number;
}

/** Published questions only, mapped to the public shape (no email, no private name). */
export async function listPublished(query: PublicQuery = {}): Promise<PublicAmaPage> {
  const db = await load();
  const pageSize = Math.min(Math.max(Math.floor(query.pageSize ?? 10), 1), 30);
  const page = Math.max(Math.floor(query.page ?? 1), 1);
  const term = cleanText(query.q ?? "").toLowerCase().slice(0, 100);
  const published = db.questions.filter((x) => x.published && x.status === "published" && x.publishedAnswer);
  const categories = AMA_CATEGORIES.map((category) => ({ category, count: published.filter((x) => x.category === category).length })).filter(
    (c) => c.count > 0,
  );
  const matched = published
    .filter((x) => !query.category || x.category === query.category)
    .filter((x) => !term || x.question.toLowerCase().includes(term) || x.publishedAnswer.toLowerCase().includes(term))
    .sort((a, b) => Date.parse(b.publishedAt ?? b.createdAt) - Date.parse(a.publishedAt ?? a.createdAt));
  return {
    items: matched.slice((page - 1) * pageSize, page * pageSize).map((x) => ({
      id: x.id,
      question: x.question,
      answer: x.publishedAnswer,
      category: x.category,
      author: displayAuthor(x),
      publishedAt: x.publishedAt ?? x.createdAt,
    })),
    total: matched.length,
    page,
    pageSize,
    categories,
  };
}

/* Admin API */

export interface AdminQuery {
  q?: string;
  category?: string;
  status?: string;
  shortlisted?: boolean;
  sort?: "newest" | "oldest";
  page?: number;
  pageSize?: number;
}

export async function listAll(query: AdminQuery = {}) {
  const db = await load();
  const pageSize = Math.min(Math.max(Math.floor(query.pageSize ?? 20), 1), 100);
  const page = Math.max(Math.floor(query.page ?? 1), 1);
  const term = cleanText(query.q ?? "").toLowerCase().slice(0, 100);
  const counts = Object.fromEntries(AMA_STATUSES.map((s) => [s, db.questions.filter((x) => x.status === s).length])) as Record<AmaStatus, number>;
  const matched = db.questions
    .filter((x) => !query.status || x.status === query.status)
    .filter((x) => !query.category || x.category === query.category)
    .filter((x) => !query.shortlisted || x.shortlisted)
    .filter((x) => !term || [x.question, x.answer, x.name, x.email].some((f) => f.toLowerCase().includes(term)))
    .sort((a, b) => (Date.parse(a.createdAt) - Date.parse(b.createdAt)) * (query.sort === "oldest" ? 1 : -1));
  return {
    items: matched.slice((page - 1) * pageSize, page * pageSize),
    total: matched.length,
    page,
    pageSize,
    counts,
    shortlistedCount: db.questions.filter((x) => x.shortlisted).length,
    all: db.questions.length,
  };
}

export interface AdminPatch {
  status?: AmaStatus;
  category?: AmaCategory;
  shortlisted?: boolean;
  showName?: boolean;
  answer?: string;
  question?: string;
}

function applyPatch(q: AmaQuestion, patch: AdminPatch, adminId: string) {
  if (q.published && (patch.status || patch.question !== undefined || patch.category)) {
    if (patch.status && patch.status !== "archived") throw new AmaError("Unpublish this question before changing its status.", 409);
    if (patch.question !== undefined || patch.category) throw new AmaError("Unpublish this question before editing it.", 409);
  }
  if (patch.category) {
    if (!AMA_CATEGORIES.includes(patch.category)) throw new AmaError("Invalid category.");
    q.category = patch.category;
  }
  if (patch.question !== undefined) {
    const v = cleanText(patch.question, true);
    if (v.length < LIMITS.questionMin || v.length > LIMITS.questionMax) throw new AmaError(`Question must be ${LIMITS.questionMin}-${LIMITS.questionMax} characters.`);
    q.question = v;
  }
  if (typeof patch.showName === "boolean") {
    if (patch.showName && (q.anonymous || !q.name)) throw new AmaError("This submission is anonymous or has no name to show.");
    q.showName = patch.showName;
  }
  if (patch.answer !== undefined) {
    const v = cleanText(patch.answer, true);
    if (v.length > LIMITS.answerMax) throw new AmaError(`Answer must be ${LIMITS.answerMax} characters or fewer.`);
    if (["rejected", "archived"].includes(q.status)) throw new AmaError("Restore this question before answering it.", 409);
    q.answer = v;
    if (v && ["pending", "shortlisted", "approved"].includes(q.status)) q.status = "answered";
    if (!v && q.status === "answered") q.status = q.shortlisted ? "shortlisted" : "approved";
  }
  if (typeof patch.shortlisted === "boolean") {
    if (patch.shortlisted && ["rejected", "archived"].includes(q.status)) throw new AmaError("Restore this question before shortlisting it.", 409);
    q.shortlisted = patch.shortlisted;
    if (patch.shortlisted && q.status === "pending") q.status = "shortlisted";
    if (!patch.shortlisted && q.status === "shortlisted") q.status = "pending";
  }
  if (patch.status && patch.status !== q.status) {
    if (patch.status === "published") throw new AmaError("Use the publish action to publish a question.");
    if (patch.status === "answered" && !q.answer) throw new AmaError("Write an answer before marking this as answered.");
    if (!STATUS_TRANSITIONS[q.status].includes(patch.status)) throw new AmaError(`Cannot move from ${q.status} to ${patch.status}.`, 409);
    if (q.published) {
      q.published = false; // archiving a published question takes it offline
      q.publishedAnswer = "";
    }
    q.status = patch.status;
    if (patch.status === "shortlisted") q.shortlisted = true;
    else if (patch.status === "rejected" || patch.status === "archived") q.shortlisted = false;
  }
  q.updatedAt = now();
  q.adminId = adminId;
}

function find(db: DbShape, id: string) {
  const q = db.questions.find((x) => x.id === id);
  if (!q) throw new AmaError("Question not found.", 404);
  return q;
}

export function updateQuestion(id: string, patch: AdminPatch, adminId: string) {
  return mutate((db) => {
    const q = find(db, id);
    applyPatch(q, patch, adminId);
    return { ...q };
  });
}

export function publishQuestion(id: string, adminId: string) {
  return mutate((db) => {
    const q = find(db, id);
    if (["rejected", "archived"].includes(q.status)) throw new AmaError("Restore this question before publishing it.", 409);
    if (!q.answer) throw new AmaError("Write an answer before publishing.", 409);
    q.publishedAnswer = q.answer;
    q.published = true;
    q.status = "published";
    q.publishedAt = now();
    q.updatedAt = q.publishedAt;
    q.adminId = adminId;
    return { ...q };
  });
}

export function unpublishQuestion(id: string, adminId: string) {
  return mutate((db) => {
    const q = find(db, id);
    if (!q.published) throw new AmaError("This question is not published.", 409);
    q.published = false;
    q.publishedAnswer = "";
    q.status = "answered";
    q.publishedAt = null;
    q.updatedAt = now();
    q.adminId = adminId;
    return { ...q };
  });
}

export function deleteQuestions(ids: string[]) {
  return mutate((db) => {
    const set = new Set(ids);
    const before = db.questions.length;
    db.questions = db.questions.filter((x) => !set.has(x.id));
    return before - db.questions.length;
  });
}

export function bulkUpdate(ids: string[], patch: Pick<AdminPatch, "status" | "shortlisted">, adminId: string) {
  return mutate((db) => {
    let changed = 0;
    const skipped: string[] = [];
    for (const id of ids) {
      const q = db.questions.find((x) => x.id === id);
      if (!q) continue;
      const copy = { ...q };
      try {
        applyPatch(copy, patch, adminId);
        Object.assign(q, copy);
        changed++;
      } catch {
        skipped.push(id);
      }
    }
    return { changed, skipped: skipped.length };
  });
}

export { AMA_STATUSES };
export type { AmaCategory };
