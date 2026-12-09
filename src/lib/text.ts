/** Text helpers shared by data and components. */

/** Words whose own spelling is fixed, so they are never re-cased. */
const KEEP = new Set([
  "iPhone", "iPad", "iOS", "macOS", "iMac", "WhatsApp", "eSign", "eInvoice", "eWay",
  "API", "APIs", "SaaS", "QR", "CSV", "PDF", "SMTP", "GST", "CMMS", "FAQ", "FAQs", "HR", "IT",
  "ESG", "CSR", "SSO", "SMS", "URL", "URLs", "UI", "UX", "KPI", "KPIs", "ID", "IDs", "UAE",
]);

const HAS_INNER_CAP = /\p{Ll}\p{Lu}/u;

function capWord(word: string): string {
  if (!word || word.startsWith("&")) return word;
  const m = word.match(/^([^\p{L}\p{N}]*)(.*)$/u);
  if (!m) return word;
  const [, lead, rest] = m;
  if (!rest) return word;
  if (rest.startsWith("&")) return word; // HTML entity
  const core = rest.replace(/[^\p{L}\p{N}]+$/u, "");
  if (KEEP.has(core)) return word;
  if (/@|:\/\/|^www\.|\.(com|org|net|io|si)\b/i.test(rest)) return word;
  if (HAS_INNER_CAP.test(rest)) return word;
  const first = rest.charAt(0);
  if (!/\p{Ll}/u.test(first)) return word;
  return lead + first.toLocaleUpperCase() + rest.slice(1);
}

/**
 * Capitalises the first letter of every word ("Book A Free Demo").
 * Leaves brand spellings (iPhone, WhatsApp), emails and URLs alone.
 */
export function toTitleCase(input: string): string {
  return input
    .split(/(\s+)/)
    .map((token) => {
      if (!token.trim()) return token;
      // Code-like tokens (/api/v1/auth, mt_files) keep their spelling.
      if (token.startsWith("/") || token.startsWith("(/") || token.includes("_")) return token;
      // Parts joined by a hyphen or slash are capitalised one by one.
      return token
        .split(/([-/])/)
        .map((part) => (part === "-" || part === "/" ? part : capWord(part)))
        .join("");
    })
    .join("");
}

/** Dashes used as sentence breaks become commas. Number ranges are kept. */
export function removeDashBreaks(input: string): string {
  return input
    .replace(/\s*[—–]\s*/g, (m, offset: number, whole: string) => {
      const before = whole[offset - 1];
      const after = whole[offset + m.length];
      // 6–14 style ranges between digits stay as they are.
      if (/\d/.test(before ?? "") && /\d/.test(after ?? "") && m.trim() === "–") return m;
      return ", ";
    })
    .replace(/\s+-\s+/g, ", ")
    .replace(/\be-mail/gi, (m) => (m[0] === "E" ? "Email" : "email"))
    .replace(/\bre-imagine/gi, (m) => (m[0] === "R" ? "Reimagine" : "reimagine"))
    .replace(/,\s*,/g, ",")
    .replace(/\s+,/g, ",");
}

const WORDS: [RegExp, string][] = [
  [/\bmulti-tenant organization model\b/gi, "separate organization data"],
  [/\bbcrypt password hashing\b/gi, "one-way password hashing"],
  [/\bbcrypt hashing\b/gi, "one-way hashing"],
  [/\bbcrypt hashes\b/gi, "one-way hashes"],
  [/\bbcrypt\b/gi, "one-way hashing"],
  [/\bRBAC\b/g, "role-based access"],
  [/\bimmutable\b/gi, "unchangeable"],
  [/\bcomprehensive\b/gi, "complete"],
  [/\bend-to-end\b/gi, "start-to-finish"],
  [/\bleveraging\b/gi, "using"],
  [/\bleverages\b/gi, "uses"],
  [/\bleveraged\b/gi, "used"],
  [/\bleverage\b/gi, "use"],
  [/\butili[sz]ation\b/gi, "use"],
  [/\butili[sz]ing\b/gi, "using"],
  [/\butili[sz]es\b/gi, "uses"],
  [/\butili[sz]ed\b/gi, "used"],
  [/\butili[sz]e\b/gi, "use"],
  [/\bseamlessly\b/gi, "smoothly"],
  [/\bseamless\b/gi, "smooth"],
  [/\brobustly\b/gi, "strongly"],
  [/\brobust\b/gi, "strong"],
  [/\bcutting-edge\b/gi, "modern"],
  [/\bstate-of-the-art\b/gi, "modern"],
  [/\bempowering\b/gi, "helping"],
  [/\bempowers\b/gi, "helps"],
  [/\bempowered\b/gi, "helped"],
  [/\bempower\b/gi, "help"],
  [/\belevating\b/gi, "improving"],
  [/\belevates\b/gi, "improves"],
  [/\belevated\b/gi, "improved"],
  [/\belevate\b/gi, "improve"],
  [/\bunlocking\b/gi, "getting"],
  [/\bunlocks\b/gi, "gets"],
  [/\bunlocked\b/gi, "opened"],
  [/\bunlock\b/gi, "get"],
  [/\bstreamlining\b/gi, "simplifying"],
  [/\bstreamlines\b/gi, "simplifies"],
  [/\bstreamlined\b/gi, "simpler"],
  [/\bstreamline\b/gi, "simplify"],
  [/\bdelving\b/gi, "looking"],
  [/\bdelve\b/gi, "look"],
  [/\bharnessing\b/gi, "using"],
  [/\bharnesses\b/gi, "uses"],
  [/\bharness\b/gi, "use"],
  [/\bgame-chang(er|ing)\b/gi, "big help"],
  [/\brevolutioni[sz]e\b/gi, "change"],
  [/\bsynergy\b/gi, "teamwork"],
  [/\bholistic\b/gi, "complete"],
  [/\bparadigm\b/gi, "approach"],
  [/\bfacilitating\b/gi, "helping"],
  [/\bfacilitates\b/gi, "helps"],
  [/\bfacilitate\b/gi, "help"],
  [/\boptimi[sz]ing\b/gi, "improving"],
  [/\boptimi[sz]ed\b/gi, "improved"],
  [/\boptimi[sz]e\b/gi, "improve"],
  [/\bmyriad\b/gi, "many"],
  [/\bplethora of\b/gi, "lots of"],
  [/\bplethora\b/gi, "lots"],
];

/** Swaps buzzwords for everyday words, keeping the first letter's case. */
export function plainWords(input: string): string {
  let out = input;
  for (const [re, to] of WORDS) {
    out = out.replace(re, (m) => (/^\p{Lu}/u.test(m) ? to.charAt(0).toUpperCase() + to.slice(1) : to));
  }
  return out;
}

export const slugifyTitle = (title: string): string =>
  title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
