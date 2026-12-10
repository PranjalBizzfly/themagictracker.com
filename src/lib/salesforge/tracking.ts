import type { LeadContext } from "./sender.ts";

/** Reads the `tracking` object ({ page, utm }) a form adds from window.salesforgeTracking(). */
export function readTracking(body: unknown): LeadContext {
  const t = (body as { tracking?: LeadContext } | null)?.tracking;
  if (!t || typeof t !== "object") return {};
  return {
    page: t.page && typeof t.page === "object" ? t.page : undefined,
    utm: t.utm && typeof t.utm === "object" ? t.utm : undefined,
  };
}

/** Browser side: the tracking object to add to a form's JSON. */
export function clientTracking(): unknown {
  if (typeof window === "undefined") return undefined;
  return (window as unknown as { salesforgeTracking?: () => unknown }).salesforgeTracking?.();
}
