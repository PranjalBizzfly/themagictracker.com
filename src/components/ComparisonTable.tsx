import React from "react";
import { Check, X } from "lucide-react";
import { COMPARISON_ROWS } from "@/data/site";

const mark = (yes: boolean) => (
  <>
    {yes ? (
      <Check aria-hidden="true" className="mx-auto size-4 text-[var(--text-muted)]" />
    ) : (
      <X aria-hidden="true" className="mx-auto size-4 text-[var(--text-muted)]/40" />
    )}
    <span className="sr-only">{yes ? "Yes" : "No"}</span>
  </>
);

/* Fits a 360px screen without sideways scrolling: row details are hidden on phones. */
export function ComparisonTable() {
  const head = "px-1 py-4 text-center text-xs sm:px-5 sm:text-sm";
  return (
    <div className="mx-auto max-w-[1100px] overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-white">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-section)]">
            <th className="px-3 py-4 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] sm:px-6 sm:text-xs">
              Capability
            </th>
            <th className={`${head} bg-[var(--accent-soft)]/50 font-extrabold text-[var(--accent-deep)]`}>
              <span className="hidden sm:inline">The </span>Magic Tracker
            </th>
            <th className={`${head} font-bold text-[var(--text-secondary)]`}>
              <span className="sm:hidden">Sheets</span>
              <span className="hidden sm:inline">Spreadsheets</span>
            </th>
            <th className={`${head} font-bold text-[var(--text-secondary)]`}>
              <span className="hidden sm:inline">Typical </span>CMMS
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-subtle)]">
          {COMPARISON_ROWS.map((row) => (
            <tr key={row.capability} className="transition-colors duration-200 hover:bg-[var(--bg-muted)] motion-reduce:transition-none">
              <th scope="row" className="px-3 py-3.5 text-left font-normal sm:px-6">
                <span className="block text-[13.5px] font-semibold text-[var(--text-primary)] sm:text-[15px]">{row.capability}</span>
                <span className="mt-0.5 hidden text-[13.5px] text-[var(--text-muted)] sm:block">{row.detail}</span>
              </th>
              <td className="bg-[var(--accent-soft)]/20 px-1 py-3.5 text-center sm:px-5">
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                  <Check aria-hidden="true" className="size-4" />
                </span>
                <span className="sr-only">Yes</span>
              </td>
              <td className="px-1 py-3.5 text-center sm:px-5">{mark(row.sheets)}</td>
              <td className="px-1 py-3.5 text-center sm:px-5">{mark(row.cmms)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
