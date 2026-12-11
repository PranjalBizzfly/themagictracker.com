/** AMA shared types, limits and validation. Safe to import from client and server. */

export const AMA_CATEGORIES = [
  "Personal Experiences",
  "Professional Journey",
  "Business & Entrepreneurship",
  "Knowledge & Expertise",
  "Career & Growth",
  "General Questions",
  "Other",
] as const;
export type AmaCategory = (typeof AMA_CATEGORIES)[number];

export const AMA_STATUSES = ["pending", "shortlisted", "approved", "answered", "published", "rejected", "archived"] as const;
export type AmaStatus = (typeof AMA_STATUSES)[number];

export const STATUS_LABEL: Record<AmaStatus, string> = {
  pending: "Pending Review",
  shortlisted: "Shortlisted",
  approved: "Approved",
  answered: "Answered",
  published: "Published",
  rejected: "Rejected",
  archived: "Archived",
};

/**
 * Moderation workflow. Publishing is never a plain status change: it goes through the
 * publish action, which requires an answer. "published" is only left via unpublish/archive.
 */
export const STATUS_TRANSITIONS: Record<AmaStatus, AmaStatus[]> = {
  pending: ["shortlisted", "approved", "rejected", "archived"],
  shortlisted: ["pending", "approved", "rejected", "archived"],
  approved: ["pending", "shortlisted", "rejected", "archived"],
  answered: ["approved", "shortlisted", "archived", "rejected"],
  published: ["archived"],
  rejected: ["pending", "archived"],
  archived: ["pending"],
};

export const LIMITS = {
  nameMax: 80,
  emailMax: 254,
  questionMin: 10,
  questionMax: 1000,
  answerMax: 5000,
} as const;

/** Admin-side record (private fields included). Never send this to public pages. */
export interface AmaQuestion {
  id: string;
  question: string;
  name: string;
  email: string;
  anonymous: boolean;
  category: AmaCategory;
  /** Working answer (draft). */
  answer: string;
  /** Copy of the answer that was live when last published. Public pages read only this. */
  publishedAnswer: string;
  status: AmaStatus;
  shortlisted: boolean;
  published: boolean;
  /** Admin has approved showing the submitter's name (ignored when anonymous). */
  showName: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  adminId: string | null;
}

/** The only shape ever exposed publicly. */
export interface PublicAmaItem {
  id: string;
  question: string;
  answer: string;
  category: AmaCategory;
  author: string;
  publishedAt: string;
}

export interface PublicAmaPage {
  items: PublicAmaItem[];
  total: number;
  page: number;
  pageSize: number;
  categories: { category: AmaCategory; count: number }[];
}

export type SubmitField = "name" | "email" | "category" | "question";
export type SubmitErrors = Partial<Record<SubmitField, string>>;

export interface SubmitPayload {
  name: string;
  email: string;
  category: AmaCategory;
  question: string;
  anonymous: boolean;
}

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

/** Removes control characters and normalises whitespace. Output is plain text only; React escapes it on render. */
export function cleanText(input: string, multiline = false): string {
  let s = input.normalize("NFC").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, "");
  s = s.replace(/\r\n?/g, "\n");
  s = multiline ? s.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n") : s.replace(/\s+/g, " ");
  return s.trim();
}

export function validateSubmitField(field: SubmitField, p: Partial<SubmitPayload>): string | undefined {
  switch (field) {
    case "name": {
      const v = cleanText(p.name ?? "");
      if (v.length > LIMITS.nameMax) return `Name must be ${LIMITS.nameMax} characters or fewer.`;
      if (v && !/\p{L}/u.test(v)) return "Enter a real name, or tick anonymous.";
      if (v && (/[<>@]|https?:|www\./i.test(v) || /\d{4,}/.test(v))) return "Names can't contain links, email addresses or long numbers.";
      return undefined;
    }
    case "email": {
      const v = (p.email ?? "").trim();
      if (!v) return undefined;
      if (v.length > LIMITS.emailMax || !EMAIL_RE.test(v)) return "Enter a valid email address, or leave it blank.";
      return undefined;
    }
    case "category":
      return AMA_CATEGORIES.includes(p.category as AmaCategory) ? undefined : "Choose a category.";
    case "question": {
      const v = cleanText(p.question ?? "", true);
      if (!v) return "Enter your question.";
      if (v.length < LIMITS.questionMin) return `Your question needs at least ${LIMITS.questionMin} characters.`;
      if (v.length > LIMITS.questionMax) return `Your question must be ${LIMITS.questionMax} characters or fewer.`;
      if (!/[\p{L}\p{N}]/u.test(v)) return "Your question must contain words.";
      if (v.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length < 2) return "Write your question as a sentence (at least two words).";
      const chars = v.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
      if (chars.length >= 8 && new Set(chars).size <= 2) return "Your question looks like repeated characters. Please rephrase it.";
      if (/(https?:\/\/|www\.)/i.test(v) && v.replace(/(https?:\/\/|www\.)\S+/gi, "").trim().length < LIMITS.questionMin) return "Add your question in words, not just a link.";
      return undefined;
    }
  }
}

/** Validates anything untyped (as received by the API) and returns a clean payload. */
export function validateSubmit(input: unknown): { errors: SubmitErrors; data?: SubmitPayload } {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const str = (k: string) => (typeof raw[k] === "string" ? (raw[k] as string) : "");
  const anonymous = raw.anonymous === true;
  const p: SubmitPayload = {
    name: anonymous ? "" : cleanText(str("name")),
    email: str("email").trim(),
    category: str("category") as AmaCategory,
    question: cleanText(str("question"), true),
    anonymous,
  };
  const errors: SubmitErrors = {};
  for (const f of ["name", "email", "category", "question"] as const) {
    const m = validateSubmitField(f, p);
    if (m) errors[f] = m;
  }
  return Object.keys(errors).length ? { errors } : { errors, data: p };
}

export function displayAuthor(q: Pick<AmaQuestion, "anonymous" | "showName" | "name">): string {
  return !q.anonymous && q.showName && q.name ? q.name : "Anonymous";
}
