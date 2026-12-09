// Builds src/data/world-bank/gdp-per-capita.json from two World Bank API downloads
// (NY.GDP.PCAP.CD with mrnev=1, and the country list). Run: node scripts/build-gdp.mjs <gdp.json> <countries.json>
import { readFileSync, writeFileSync } from "node:fs";

const [gdpPath, countriesPath] = process.argv.slice(2);
const g = JSON.parse(readFileSync(gdpPath, "utf8"));
const c = JSON.parse(readFileSync(countriesPath, "utf8"));
const byCode = new Map(g[1].map((x) => [x.countryiso3code, x]));
const countries = c[1]
  .filter((x) => x.region.id !== "NA") // drop regional aggregates
  .map((r) => {
    const x = byCode.get(r.id);
    const has = x && x.value != null;
    return { code: r.iso2Code, code3: r.id, name: r.name, region: r.region.value.trim(), gdp: has ? Math.round(x.value) : null, year: has ? Number(x.date) : null };
  })
  .sort((a, b) => a.name.localeCompare(b.name));
const out = {
  source: "World Bank Open Data, indicator NY.GDP.PCAP.CD (GDP per capita, current US$), most recent value per country",
  url: "https://api.worldbank.org/v2/country/all/indicator/NY.GDP.PCAP.CD?format=json&mrnev=1",
  fetchedAt: "2026-12-09",
  lastUpdatedByWorldBank: g[0].lastupdated,
  countries,
};
writeFileSync("src/data/world-bank/gdp-per-capita.json", JSON.stringify(out));
console.log(countries.length, "countries,", countries.filter((r) => r.gdp == null).length, "without data");
