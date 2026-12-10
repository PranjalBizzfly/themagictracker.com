/**
 * The ONE settings reader. This site has no admin role or settings store (the AMA admin is a
 * single-password moderation area backed by a JSON file), so there is no settings page: values
 * come from env vars only. If a settings store is added later, merge it here ("saved value wins").
 */
export interface ListenerSettings {
  url?: string;
  secret?: string;
  token?: string;
}
export interface SalesforgeSettings {
  default: ListenerSettings;
  routes: Record<string, ListenerSettings>;
  defaultCountryCode?: string;
  /** form ids turned off */
  disabledForms?: string[];
  /** form id -> route override ("" = default) */
  formRoutes?: Record<string, string>;
}

type Env = Record<string, string | undefined>;

export function getSalesforgeSettings(env: Env = process.env, routeNames: string[] = []): SalesforgeSettings {
  const v = (k: string) => env[k]?.trim() || undefined;
  const listener = (suffix: string): ListenerSettings => ({
    url: v(`SALESFORGE_INBOUND_URL${suffix}`),
    secret: v(`SALESFORGE_INBOUND_SECRET${suffix}`),
    token: v(`SALESFORGE_INBOUND_TOKEN${suffix}`),
  });
  const routes: Record<string, ListenerSettings> = {};
  for (const r of routeNames) routes[r] = listener(`_${r}`);
  return { default: listener(""), routes, defaultCountryCode: v("SALESFORGE_DEFAULT_COUNTRY_CODE") };
}
