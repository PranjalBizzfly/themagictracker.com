/**
 * Salesforge lead forms. One entry per form that is SENT; adding a form = adding an entry here
 * (and calling sendLeadToSalesforge from its server handler).
 *
 * Not sent:
 *  - ama-question (Ask Me Anything): no phone field, so Salesforge could not use it.
 *  - signup (/register, /login): account creation handled by the product backend, not a lead form.
 *    To include signup, add an entry with fields {name: "fullName", phone, email} and call the sender
 *    from /api/auth/register after the backend call succeeds.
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
};
