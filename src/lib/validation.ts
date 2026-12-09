/** Shared form validators. Each returns an error message, or undefined when valid. */

const LOCAL_RE = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const LABEL_RE = /^[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;

export function validateEmail(value: string, emptyMsg = "Enter your email address."): string | undefined {
  if (!value.trim()) return emptyMsg;
  if (/\s/.test(value.trim())) return "Email can't contain spaces.";
  const v = value.trim();
  if (v.length > 254) return "That email address is too long.";
  const at = v.indexOf("@");
  if (at === -1) return "Email must include an @ symbol.";
  if (v.indexOf("@", at + 1) !== -1) return "Email can only contain one @ symbol.";
  const local = v.slice(0, at);
  const domain = v.slice(at + 1);
  if (!local || local.length > 64 || !LOCAL_RE.test(local)) return "Enter a valid name before the @, like name@company.com.";
  if (!domain) return "Add a domain after the @, like company.com.";
  const labels = domain.split(".");
  if (labels.length < 2 || !labels.every((l) => LABEL_RE.test(l)) || !/^[A-Za-z]{2,}$/.test(labels[labels.length - 1])) {
    return "Enter a valid domain, like company.com.";
  }
  return undefined;
}

/** Unicode letters, spaces, apostrophes, periods and hyphens only. */
const NAME_RE = /^\p{L}[\p{L}\p{M}\s'’.-]*$/u;

export function validateName(value: string, emptyMsg = "Enter your full name."): string | undefined {
  const v = value.trim();
  if (!v) return emptyMsg;
  if (v.length < 2) return "Name must be at least 2 characters.";
  if (v.length > 60) return "Name must be 60 characters or fewer.";
  if (/\d/.test(v)) return "Name can't contain numbers.";
  return NAME_RE.test(v) ? undefined : "Use letters, spaces, apostrophes and periods only.";
}

export function validateSubject(value: string, min = 3, max = 120): string | undefined {
  const v = value.trim();
  if (!v) return "Add a subject.";
  if (v.length < min) return `Subject must be at least ${min} characters.`;
  return v.length > max ? `Subject must be ${max} characters or fewer.` : undefined;
}

export function validateCompany(value: string, optional = true): string | undefined {
  const v = value.trim();
  if (!v) return optional ? undefined : "Enter your company name.";
  if (v.length < 2) return "Company name must be at least 2 characters.";
  if (v.length > 100) return "Company name must be 100 characters or fewer.";
  return /^[\p{L}\p{M}\p{N}\s.,&'’()/:+-]+$/u.test(v) ? undefined : "Use letters, numbers and common punctuation only.";
}

export function validateWebsite(value: string, optional = true): string | undefined {
  const v = value.trim();
  if (!v) return optional ? undefined : "Enter your website.";
  if (v.length > 200) return "Website must be 200 characters or fewer.";
  if (/\s/.test(v)) return "Website can't contain spaces.";
  return /^(https?:\/\/)?([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(\/\S*)?$/i.test(v)
    ? undefined
    : "Enter a valid website, like company.com.";
}

export function validateChoice(value: string, options: readonly string[], emptyMsg = "Choose an option."): string | undefined {
  return value && options.includes(value) ? undefined : emptyMsg;
}

export function validateOrganization(value: string): string | undefined {
  const v = value.trim();
  if (!v) return "Enter your organization name.";
  if (v.length < 2) return "Organization name must be at least 2 characters.";
  if (v.length > 256) return "Organization name must be 256 characters or fewer.";
  if (!/^[\p{L}\p{N}]/u.test(v)) return "Organization name must start with a letter or number.";
  return /^[\p{L}\p{M}\p{N}\s.,&'’()/:+-]+$/u.test(v)
    ? undefined
    : "Use letters, numbers and common punctuation (., & ', ( ) / : +).";
}

export function validateShortName(value: string): string | undefined {
  const v = value.trim();
  if (!v) return "Enter a short name.";
  return /^[a-zA-Z0-9-]{2,10}$/.test(v) ? undefined : "Use 2-10 letters, numbers or hyphens.";
}

export function validateMessage(value: string, min = 10, max = 2000): string | undefined {
  const v = value.trim();
  if (!v) return "Please describe how we can help.";
  if (v.length < min) return `Please add a little more detail (at least ${min} characters).`;
  return v.length > max ? `Please keep your message to ${max} characters or fewer.` : undefined;
}

export const PASSWORD_RULES = [
  { id: "len", label: "8+ Characters", test: (p: string) => p.length >= 8 },
  { id: "upper", label: "Uppercase Letter", test: (p: string) => /[A-Z]/.test(p) },
  { id: "lower", label: "Lowercase Letter", test: (p: string) => /[a-z]/.test(p) },
  { id: "num", label: "Number", test: (p: string) => /\d/.test(p) },
  { id: "special", label: "Special Character", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export function validatePassword(value: string): string | undefined {
  if (!value) return "Create a password.";
  if (value.length > 64) return "Password must be 64 characters or fewer.";
  return PASSWORD_RULES.every((r) => r.test(value)) ? undefined : "Password doesn't meet all the rules below.";
}

export function validateConfirm(value: string, password: string): string | undefined {
  if (!value) return "Re-enter your password.";
  return value === password ? undefined : "Passwords don't match.";
}

/** 0 to 4 strength with a label, for the live meter. */
export function passwordStrength(p: string): { score: 0 | 1 | 2 | 3 | 4; label: string } {
  if (!p) return { score: 0, label: "" };
  const met = PASSWORD_RULES.filter((r) => r.test(p)).length;
  let score = Math.max(1, met - 1) as number; // 1..4 from rules
  if (met < PASSWORD_RULES.length) score = Math.min(score, 3);
  if (met === PASSWORD_RULES.length && p.length >= 12) score = 4;
  else if (met === PASSWORD_RULES.length) score = 3;
  const s = Math.min(4, Math.max(1, score)) as 1 | 2 | 3 | 4;
  return { score: s, label: ["", "Weak", "Fair", "Good", "Strong"][s] };
}
