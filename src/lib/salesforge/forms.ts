/**
 * Salesforge lead forms. One entry per form that is SENT; adding a form = adding an entry here
 * (and calling sendLeadToSalesforge from its server handler).
 *
 * Not sent:
 *  - login, "sign in another way", forgot password: credentials / email only, not leads.
 *
 * ama-question has no phone field: it is sent on request and lands in Salesforge's "needs review".
 */
export interface SalesforgeFormDef {
  name: string;
  /** our lead key -> their form field name */
  fields: Partial<Record<"name" | "first_name" | "last_name" | "phone" | "email" | "city" | "state" | "pincode" | "language" | "notes", string>>;
  /** their field names passed through as extra keys */
  extras?: string[];
  product?: { fixed: string } | { field: string; options: string[] } | { fromPage: true };
  /** upper-case route name; left out = default listener */
  route?: string;
}

export const SALESFORGE_FORMS: Record<string, SalesforgeFormDef> = {
  contact: {
    name: "Contact / support request",
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["subject", "category"],
  },
  signup: {
    name: "Sign up (register)",
    fields: { name: "fullName", phone: "phone", email: "email" },
    extras: ["organization", "shortName", "cycle"],
    product: { field: "plan", options: ["Pro"] },
  },
  "create-organization": {
    name: "Create your organization",
    fields: { name: "adminName", phone: "phone", email: "email" },
    extras: ["orgName", "orgShortName", "industry", "country", "cycle"],
    product: { field: "plan", options: ["Pro"] },
  },
  "ama-question": {
    name: "Ask Me Anything question",
    fields: { name: "name", email: "email", notes: "question" },
    extras: ["category"],
  },
};
