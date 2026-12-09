/** International phone validation: country dial code + national number length. */
import { COUNTRIES, getCountry } from "./countries";

export { COUNTRIES, DEFAULT_COUNTRY, getCountry, searchCountries, flagEmoji } from "./countries";
export type { Country } from "./countries";

export const PHONE_DIGITS_ONLY = "Digits only: no letters, spaces or symbols.";

/** Longest national number allowed for the country (use as the input's maxLength). */
export function phoneMaxLength(countryCode: string): number {
  return getCountry(countryCode).max;
}

/** Strips everything but digits. `rejected` is true when something was removed. */
export function sanitizePhoneInput(raw: string, countryCode: string): { value: string; rejected: boolean } {
  const digits = raw.replace(/\D/g, "");
  const value = digits.slice(0, phoneMaxLength(countryCode));
  return { value, rejected: digits.length !== raw.length };
}

/**
 * Validates a phone number (digits only, dial code chosen separately) for a country.
 * Returns an error message or undefined. `optional` lets an empty value pass.
 */
export function validatePhone(countryCode: string, input: string, optional = false): string | undefined {
  const v = (input ?? "").trim();
  if (!v) return optional ? undefined : "Enter your phone number.";
  if (!COUNTRIES.some((c) => c.code === countryCode)) return "Choose a country code.";
  if (!/^\d+$/.test(v)) return PHONE_DIGITS_ONLY;
  const c = getCountry(countryCode);
  if (v.startsWith("0")) return "Enter the number without a leading 0.";
  if (v.length < c.min || v.length > c.max) {
    const len = c.min === c.max ? `${c.min} digits` : `${c.min}-${c.max} digits`;
    return `${c.name} numbers have ${len} after ${c.dial}.`;
  }
  return undefined;
}

/** "+91 9876543210" style. */
export function formatPhone(countryCode: string, input: string): string {
  return `${getCountry(countryCode).dial} ${input}`;
}
