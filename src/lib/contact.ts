/** Contact and signup payload validation, shared by the forms and the API routes. */
import { formatPhone, getCountry, validatePhone } from "./phone";
import {
  validateChoice,
  validateConfirm,
  validateEmail,
  validateMessage,
  validateName,
  validateOrganization,
  validatePassword,
  validateShortName,
  validateSubject,
} from "./validation";

export const CONTACT_CATEGORIES = ["General", "Technical Issue", "Billing", "Feature Request", "Account"] as const;
export type ContactCategory = (typeof CONTACT_CATEGORIES)[number];

export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 2000;

export type ContactField = "name" | "email" | "phone" | "subject" | "category" | "message";
export type FieldErrors<K extends string = string> = Partial<Record<K, string>>;

export interface ContactPayload {
  name: string;
  email: string;
  /** ISO country code, e.g. "IN". */
  country: string;
  /** National number, digits only. */
  phone: string;
  /** Dial code with plus sign, e.g. "+91". Checked against `country`. */
  dialCode?: string;
  subject: string;
  category: string;
  message: string;
}

export const CONTACT_FIELDS: ContactField[] = ["name", "email", "phone", "subject", "category", "message"];

export function validateContactField(field: ContactField, p: Partial<ContactPayload>): string | undefined {
  switch (field) {
    case "name":
      return validateName(p.name ?? "", "Enter your name.");
    case "email":
      return validateEmail(p.email ?? "", "Enter your work email.");
    case "phone":
      return validatePhone(p.country ?? "", p.phone ?? "");
    case "subject":
      return validateSubject(p.subject ?? "");
    case "category":
      return validateChoice(p.category ?? "", CONTACT_CATEGORIES, "Choose a category.");
    case "message":
      return validateMessage(p.message ?? "", MESSAGE_MIN, MESSAGE_MAX);
  }
}

/** Validates a whole contact payload (anything untyped, as received by the API). */
export function validateContact(input: unknown): { errors: FieldErrors<ContactField>; data?: ContactPayload } {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const str = (k: string) => (typeof raw[k] === "string" ? (raw[k] as string) : "");
  const p: ContactPayload = {
    name: str("name").trim(),
    email: str("email").trim(),
    country: str("country"),
    phone: str("phone").trim(),
    dialCode: str("dialCode") || undefined,
    subject: str("subject").trim(),
    category: str("category"),
    message: str("message").trim(),
  };
  const errors: FieldErrors<ContactField> = {};
  for (const f of CONTACT_FIELDS) {
    const msg = validateContactField(f, p);
    if (msg) errors[f] = msg;
  }
  if (!errors.phone && p.dialCode && p.dialCode !== getCountry(p.country).dial) {
    errors.phone = "The country code doesn't match the selected country.";
  }
  return Object.keys(errors).length ? { errors } : { errors, data: p };
}

/** Plain text body for the support message. */
export function buildContactMessage(p: ContactPayload): string {
  return `Name: ${p.name}\nEmail: ${p.email}\nPhone: ${formatPhone(p.country, p.phone)} (${getCountry(p.country).name})\nCategory: ${p.category}\n\n${p.message}`;
}

/* Signup */

export interface RegisterPayload {
  fullName: string;
  email: string;
  country: string;
  phone: string;
  organization: string;
  shortName: string;
  password: string;
  confirm?: string;
}
export type RegisterField = "fullName" | "email" | "phone" | "organization" | "shortName" | "password" | "confirm";

/** Validates signup details (anything untyped, as received by the API). */
export function validateRegister(input: unknown): { errors: FieldErrors<RegisterField>; data?: RegisterPayload } {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const str = (k: string) => (typeof raw[k] === "string" ? (raw[k] as string) : "");
  const p: RegisterPayload = {
    fullName: str("fullName").trim(),
    email: str("email").trim(),
    country: str("country"),
    phone: str("phone").trim(),
    organization: str("organization").trim(),
    shortName: str("shortName").trim(),
    password: str("password"),
    confirm: typeof raw.confirm === "string" ? (raw.confirm as string) : undefined,
  };
  const errors: FieldErrors<RegisterField> = {};
  const set = (f: RegisterField, m: string | undefined) => {
    if (m) errors[f] = m;
  };
  set("fullName", validateName(p.fullName));
  set("email", validateEmail(p.email, "Enter your email ID."));
  set("phone", validatePhone(p.country, p.phone));
  set("organization", validateOrganization(p.organization));
  set("shortName", validateShortName(p.shortName));
  if ("password" in raw) set("password", validatePassword(p.password));
  if (p.confirm !== undefined) set("confirm", validateConfirm(p.confirm, p.password));
  return Object.keys(errors).length ? { errors } : { errors, data: p };
}
