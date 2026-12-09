/**
 * Responsive audit: loads pages at many device sizes and reports horizontal overflow,
 * elements that stick out of the viewport, tiny tap targets on touch sizes and console errors.
 *   PLAYWRIGHT_BROWSERS_PATH=.pw-browsers AMA_ADMIN_PASSWORD=... node scripts/responsive-audit.mjs http://localhost:3111
 * Screenshots go to .shots/.
 */
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const base = process.argv[2] || "http://localhost:3000";
const password = process.env.AMA_ADMIN_PASSWORD;
const DEVICES = [
  ["iPhone SE", 320, 568, true],
  ["Galaxy S (360)", 360, 640, true],
  ["iPhone 8", 375, 667, true],
  ["iPhone 14", 390, 844, true],
  ["Pixel 7 / Plus", 414, 896, true],
  ["Phone landscape", 844, 390, true],
  ["Tablet portrait", 768, 1024, true],
  ["iPad Air", 820, 1180, true],
  ["Tablet landscape", 1024, 768, true],
  ["Laptop", 1280, 800, false],
  ["Desktop", 1440, 900, false],
  ["Full HD", 1920, 1080, false],
  ["QHD", 2560, 1440, false],
];
const PAGES = ["/", "/ama", "/admin/ama", "/contact", "/integrations", "/about/awards-and-recognition", "/pricing/fair-price-guarantee", "/pricing", "/login", "/signup", "/security", "/the-magic-tracker"];

mkdirSync(".shots", { recursive: true });
const browser = await chromium.launch();
const issues = [];

// seed AMA content + admin session
const seedCtx = await browser.newContext();
const api = seedCtx.request;
const hdr = { "Content-Type": "application/json", Origin: base };
await api.post(`${base}/api/ama/admin/login`, { headers: hdr, data: { password } });
const ids = [];
const longWord = "Supercalifragilisticexpialidocious".repeat(4);
for (const [i, q] of [
  `AUDIT How do you decide what to prioritise when everything feels urgent and the team is stretched thin? ${i0()}`,
  `AUDIT ${longWord} unbroken string test`,
  "AUDIT Short question about career growth?",
].entries()) {
  const r = await api.post(`${base}/api/ama/questions`, { headers: { ...hdr, "X-Forwarded-For": `10.77.0.${i + 1}` }, data: { name: "Asha Verma", category: "Career & Growth", question: q, anonymous: false } });
  if (!r.ok()) console.log("seed fail", r.status());
}
function i0() {
  return "Please include examples from your own experience.";
}
const list = await (await api.get(`${base}/api/ama/admin/questions?q=AUDIT&pageSize=50`)).json();
for (const q of list.items) {
  await api.patch(`${base}/api/ama/admin/questions/${q.id}`, { headers: hdr, data: { answer: "This is a published answer. ".repeat(12) } });
  await api.patch(`${base}/api/ama/admin/questions/${q.id}`, { headers: hdr, data: { action: "publish" } });
  ids.push(q.id);
}
const adminState = await seedCtx.storageState();

for (const [name, w, h, touch] of DEVICES) {
  for (const path of PAGES) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch && w < 600, storageState: path.startsWith("/admin") ? adminState : undefined });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 120)));
    try {
      await page.goto(base + path, { waitUntil: "load", timeout: 30000 });
      await page.waitForTimeout(700);
      // Scroll to trigger reveal animations
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
      });
      if (path === "/ama") {
        await page.locator('#answers button[aria-expanded]').first().click().catch(() => {});
      }
      const res = await page.evaluate((vw) => {
        const doc = document.documentElement;
        const overflowX = doc.scrollWidth - doc.clientWidth;
        const bad = [];
        for (const el of document.querySelectorAll("body *")) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          const cs = getComputedStyle(el);
          if (cs.position === "fixed" || cs.visibility === "hidden") continue;
          if (r.right > vw + 1 || r.left < -1) {
            // ignore if inside a clipping/scrolling ancestor
            let p = el.parentElement,
              clipped = false;
            while (p && p !== document.body) {
              const o = getComputedStyle(p);
              if (/(hidden|auto|scroll|clip)/.test(o.overflowX)) {
                clipped = true;
                break;
              }
              p = p.parentElement;
            }
            if (!clipped) bad.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)} [${Math.round(r.left)}..${Math.round(r.right)}]`);
          }
        }
        return { overflowX, bad: bad.slice(0, 4), nBad: bad.length };
      }, w);
      if (res.overflowX > 1 || res.nBad) issues.push({ name, w, path, ...res });
      if (errors.length) issues.push({ name, w, path, errors });
      if (path === "/ama" || path === "/admin/ama" || (path === "/" && [320, 768, 1440].includes(w)) || path === "/contact") {
        if ([320, 390, 768, 1440].includes(w)) await page.screenshot({ path: `.shots/${path.replace(/\//g, "_") || "home"}-${w}.png`, fullPage: false });
      }
      // admin detail panel
      if (path === "/admin/ama") {
        const row = page.locator("ul button.min-w-0").first();
        if (await row.count()) {
          await row.click();
          await page.waitForTimeout(300);
          const dlg = await page.evaluate(() => {
            const d = document.querySelector('[role="dialog"]');
            if (!d) return { missing: true };
            const r = d.getBoundingClientRect();
            return { right: r.right, width: r.width, over: document.documentElement.scrollWidth - document.documentElement.clientWidth, fits: r.bottom <= innerHeight + 1 };
          }, w);
          if (dlg.missing || dlg.right > w + 1 || dlg.over > 1 || !dlg.fits) issues.push({ name, w, path: "admin dialog", ...dlg });
          if ([320, 768, 1440].includes(w)) await page.screenshot({ path: `.shots/admin-dialog-${w}.png` });
        }
      }
      if (touch && (path === "/ama" || path === "/admin/ama" || path === "/contact")) {
        const small = await page.evaluate(() => {
          const out = [];
          for (const el of document.querySelectorAll("button, a, input:not([type=hidden]), select, textarea, summary")) {
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height || getComputedStyle(el).visibility === "hidden") continue;
            if (el.type === "checkbox" && (el.closest("label") || r.height >= 24)) continue;
            if (r.height < 36 && !(el.tagName === "A" && el.closest("p, li, nav, footer"))) out.push(`${el.tagName.toLowerCase()} "${(el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 24)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
          }
          return out.slice(0, 4);
        });
        if (small.length) issues.push({ name, w, path, smallTargets: small });
      }
    } catch (e) {
      issues.push({ name, w, path, fail: String(e).slice(0, 100) });
    }
    await ctx.close();
  }
}

// cleanup seeded rows
await api.post(`${base}/api/ama/admin/bulk`, { headers: hdr, data: { ids, action: "delete" } });
await browser.close();
console.log(`${DEVICES.length} device sizes x ${PAGES.length} pages = ${DEVICES.length * PAGES.length} checks`);
console.log(issues.length ? JSON.stringify(issues, null, 1) : "No issues found");
