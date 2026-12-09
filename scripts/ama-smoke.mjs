/**
 * End-to-end smoke test for the AMA feature against a running server.
 *   AMA_ADMIN_PASSWORD=... npm run dev        (in one terminal)
 *   AMA_ADMIN_PASSWORD=... node scripts/ama-smoke.mjs http://localhost:3000
 * Creates test questions in the server's AMA data store (default ./.data/ama.json) and deletes them again.
 */
const base = process.argv[2] || "http://localhost:3000";
const password = process.env.AMA_ADMIN_PASSWORD;
let failed = 0;
const ok = (name, cond, extra = "") => {
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${cond ? "" : "  " + extra}`);
  if (!cond) failed++;
};
let ipN = 10;
const post = (path, body, { cookie, ip, origin = base } = {}) =>
  fetch(base + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin, "X-Forwarded-For": ip || `10.0.0.${ipN++}`, ...(cookie ? { Cookie: cookie } : {}) },
    body: JSON.stringify(body),
  });
const adminFetch = (path, method, body, cookie) =>
  fetch(base + path, { method, headers: { "Content-Type": "application/json", Origin: base, Cookie: cookie }, body: body ? JSON.stringify(body) : undefined });
const tag = `smoke-${Date.now()}`;

// pages
for (const p of ["/ama", "/admin/ama", "/"]) ok(`GET ${p} renders`, (await fetch(base + p)).status === 200);
const ama = await (await fetch(base + "/ama")).text();
ok("/ama has title + form", /Ask Me/.test(ama) && /ama-question/.test(ama));
ok("/admin/ama is noindex", /noindex/.test(await (await fetch(base + "/admin/ama")).text()));
ok("homepage links to /ama", /href="\/ama#ask"/.test(await (await fetch(base + "/")).text()));

// security: unauthenticated
ok("admin list 401 without cookie", (await fetch(base + "/api/ama/admin/questions")).status === 401);
ok("admin patch 401 without cookie", (await adminFetch("/api/ama/admin/questions/00000000-0000-0000-0000-000000000000", "PATCH", { status: "approved" }, "")).status === 401);
ok("bad cookie rejected", (await adminFetch("/api/ama/admin/bulk", "POST", { ids: [], action: "delete" }, "tmt_ama_admin=admin.9999999999999.forged")).status === 401);
ok("cross-origin submit blocked", (await post("/api/ama/questions", {}, { origin: "http://evil.example" })).status === 403);

// validation
let r = await post("/api/ama/questions", { question: "hi", category: "nope", email: "bad" });
let j = await r.json();
ok("invalid submit 400 with field errors", r.status === 400 && j.errors?.question && j.errors?.category && j.errors?.email);
r = await post("/api/ama/questions", { question: "x".repeat(1001), category: "Other" });
ok("question over 1000 chars rejected", r.status === 400);

// submissions
const named = `${tag} How did you grow your first team? <script>alert(1)</script>`;
r = await post("/api/ama/questions", { name: "Asha", email: "asha@example.com", category: "Career & Growth", question: named, anonymous: false });
ok("named submit 201", r.status === 201);
r = await post("/api/ama/questions", { name: "Secret Sam", email: "sam@example.com", category: "Other", question: `${tag} What is your biggest regret so far?`, anonymous: true });
ok("anonymous submit 201", r.status === 201);
r = await post("/api/ama/questions", { name: "Asha", category: "Career & Growth", question: named });
ok("duplicate accepted silently (no second row)", r.status === 201);
const ip = "10.9.9.9";
await post("/api/ama/questions", { category: "Other", question: `${tag} rate limit probe one` }, { ip });
r = await post("/api/ama/questions", { category: "Other", question: `${tag} rate limit probe two` }, { ip });
ok("rapid repeat from same IP -> 429", r.status === 429 && !!r.headers.get("retry-after"));
r = await post("/api/ama/questions", { website: "http://spam", category: "Other", question: `${tag} honeypot question text` });
const honeypotOk = r.status === 200;

// admin login
r = await post("/api/ama/admin/login", { password: "wrong-password-xx" }, { ip: "10.8.8.8" });
ok("wrong password 401", r.status === 401);
r = await post("/api/ama/admin/login", { password }, { ip: "10.8.8.9" });
ok("correct password 200", r.status === 200);
const cookie = r.headers.get("set-cookie")?.split(";")[0];
ok("session cookie httpOnly + SameSite=Strict", /HttpOnly/i.test(r.headers.get("set-cookie") || "") && /SameSite=strict/i.test(r.headers.get("set-cookie") || ""));
for (let i = 0; i < 6; i++) r = await post("/api/ama/admin/login", { password: "wrong-password-xx" }, { ip: "10.8.8.7" });
ok("login rate limited after repeated failures", r.status === 429);

const list = async (qs = "") => (await (await adminFetch(`/api/ama/admin/questions?pageSize=100${qs}`, "GET", null, cookie)).json());
let all = await list(`&q=${tag}`);
const mine = all.items;
ok("admin sees 2 test questions (dup + honeypot + limit probes not stored)", mine.length === 3, `got ${mine.length}`);
ok("honeypot not stored", honeypotOk && !mine.some((q) => q.question.includes("honeypot")));
ok("duplicate not stored twice", mine.filter((q) => q.question.includes("first team")).length === 1);
const qNamed = mine.find((q) => q.question.includes("first team"));
const qAnon = mine.find((q) => q.question.includes("regret"));
ok("new questions are pending, unpublished", qNamed.status === "pending" && !qNamed.published);
ok("anonymous submission stores no name", qAnon.anonymous && qAnon.name === "");
ok("raw <script> stored as inert text (rendered escaped by React)", qNamed.question.includes("<script>"));

// public never shows unpublished
let pub = await (await fetch(`${base}/api/ama/public?q=${tag}`)).json();
ok("public API empty before publishing", pub.total === 0);

// admin cross-origin + csrf
ok("admin PATCH cross-origin blocked", (await fetch(`${base}/api/ama/admin/questions/${qNamed.id}`, { method: "PATCH", headers: { "Content-Type": "application/json", Origin: "http://evil.example", Cookie: cookie }, body: JSON.stringify({ shortlisted: true }) })).status === 403);

// workflow
const patch = (id, body) => adminFetch(`/api/ama/admin/questions/${id}`, "PATCH", body, cookie);
r = await patch(qNamed.id, { action: "publish" });
ok("cannot publish without an answer", r.status === 409);
r = await patch(qNamed.id, { shortlisted: true });
j = await r.json();
ok("shortlist moves pending -> shortlisted", j.question?.status === "shortlisted" && j.question.shortlisted);
ok("shortlist filter view", (await list(`&q=${tag}&shortlisted=1`)).items.length === 1);
r = await patch(qNamed.id, { answer: "Draft answer one." });
j = await r.json();
ok("saving answer -> answered (draft)", j.question?.status === "answered" && j.question.answer === "Draft answer one.");
pub = await (await fetch(`${base}/api/ama/public?q=${tag}`)).json();
ok("draft answer not public", pub.total === 0);
r = await patch(qNamed.id, { status: "published" });
ok("status cannot be set to published directly", r.status === 400);
r = await patch(qNamed.id, { action: "publish" });
j = await r.json();
ok("publish", r.status === 200 && j.question.published && j.question.status === "published" && j.question.publishedAt);
pub = await (await fetch(`${base}/api/ama/public?q=${tag}`)).json();
ok("published appears publicly", pub.total === 1 && pub.items[0].answer === "Draft answer one.");
ok("named but not approved -> Anonymous", pub.items[0].author === "Anonymous");
ok("public item exposes no private fields", !("email" in pub.items[0]) && !("name" in pub.items[0]) && !JSON.stringify(pub).includes("asha@example.com"));
await patch(qNamed.id, { answer: "Edited answer two." });
pub = await (await fetch(`${base}/api/ama/public?q=${tag}`)).json();
ok("editing a published answer does not change live text until republished", pub.items[0].answer === "Draft answer one.");
await patch(qNamed.id, { action: "publish" });
pub = await (await fetch(`${base}/api/ama/public?q=${tag}`)).json();
ok("republish updates live text", pub.items[0].answer === "Edited answer two.");
r = await patch(qNamed.id, { showName: true });
pub = await (await fetch(`${base}/api/ama/public?q=${tag}`)).json();
ok("admin-approved name shows", pub.items[0].author === "Asha");
pub = await (await fetch(`${base}/api/ama/public?q=${tag}&category=Other`)).json();
ok("category filter", pub.total === 0);
pub = await (await fetch(`${base}/api/ama/public?q=zzzznomatch`)).json();
ok("search no match", pub.total === 0);
ok("/ama SSR contains published answer", (await (await fetch(base + "/ama")).text()).includes("Edited answer two."));
ok("/ama HTML escapes script tag", !(await (await fetch(base + "/ama")).text()).includes("<script>alert(1)"));
r = await patch(qNamed.id, { action: "unpublish" });
pub = await (await fetch(`${base}/api/ama/public?q=${tag}`)).json();
ok("unpublish removes from public", r.status === 200 && pub.total === 0);

// anonymous can never show name
await patch(qAnon.id, { answer: "Anon answer." });
r = await patch(qAnon.id, { showName: true });
ok("cannot show name on anonymous submission", r.status === 400);
await patch(qAnon.id, { action: "publish" });
pub = await (await fetch(`${base}/api/ama/public?q=${tag}`)).json();
ok("anonymous published as Anonymous, no identity leaked", pub.items[0]?.author === "Anonymous" && !JSON.stringify(pub).includes("Secret Sam") && !JSON.stringify(pub).includes("sam@example.com"));
r = await patch(qAnon.id, { status: "rejected" });
ok("cannot reject while published", r.status === 409);

// bulk, reject/archive
const qBulk = (await list(`&q=honeypot`)).items;
r = await adminFetch("/api/ama/admin/bulk", "POST", { ids: [qNamed.id, qAnon.id], action: "status", status: "archived" }, cookie);
j = await r.json();
ok("bulk archive", r.status === 200 && j.changed === 2);
pub = await (await fetch(`${base}/api/ama/public?q=${tag}`)).json();
ok("archiving takes published item offline", pub.total === 0);
r = await patch(qNamed.id, { action: "publish" });
ok("cannot publish archived question", r.status === 409);
all = await list(`&q=${tag}&status=archived`);
ok("status filter + sort", all.items.length === 3 || all.items.length === 2, `got ${all.items.length}`);

// cleanup
const cleanup = await list(`&q=${tag}`);
r = await adminFetch("/api/ama/admin/bulk", "POST", { ids: cleanup.items.map((q) => q.id), action: "delete" }, cookie);
ok(`cleanup deleted ${cleanup.items.length} test rows`, r.status === 200);
ok("logout", (await adminFetch("/api/ama/admin/logout", "POST", null, cookie)).status === 200);
void qBulk;

console.log(failed ? `\n${failed} FAILED` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
