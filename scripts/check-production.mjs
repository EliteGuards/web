#!/usr/bin/env node
/**
 * Post-deploy checks for a live EliteGuard deployment.
 *
 *   SITE_URL=https://your-domain.com \
 *   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co \
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY=... \
 *   node scripts/check-production.mjs
 *
 * Uses only the public anon key, exactly like an anonymous visitor. Every write it
 * attempts is one that MUST be rejected, so it never changes data.
 * Exit code 1 if anything fails.
 */

const SITE = (process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
const SB = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/$/, "");
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

if (!SITE || !SB || !KEY) {
  console.error("Set SITE_URL, NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  process.exit(2);
}

let failed = 0;
function check(ok, name, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${!ok && detail ? `  (${detail})` : ""}`);
  if (!ok) failed++;
}

const H = { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" };
const rest = (path, init = {}) => fetch(`${SB}/rest/v1/${path}`, { ...init, headers: { ...H, ...init.headers } });
const json = async (res) => {
  try {
    return await res.json();
  } catch {
    return null;
  }
};

console.log(`\n== Database rules (anonymous visitor) on ${SB}`);
{
  let r = await rest("posts?select=id&status=eq.draft");
  let body = await json(r);
  check(r.ok && Array.isArray(body) && body.length === 0, "draft posts are hidden", JSON.stringify(body)?.slice(0, 80));

  r = await rest("posts?select=id,published_at&status=eq.published");
  body = await json(r);
  const future = (body ?? []).filter((p) => p.published_at > new Date().toISOString());
  check(r.ok && future.length === 0, "scheduled (future) posts are hidden");

  r = await rest("submissions?select=id&limit=1");
  body = await json(r);
  check(r.ok && Array.isArray(body) && body.length === 0, "submissions cannot be read", JSON.stringify(body)?.slice(0, 80));

  r = await rest("admins?select=user_id&limit=1");
  body = await json(r);
  check(Array.isArray(body) && body.length === 0, "admins table cannot be read");

  r = await rest("posts?id=not.is.null", { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify({ title: "x" }) });
  body = await json(r);
  check(Array.isArray(body) && body.length === 0, "posts cannot be updated");

  r = await rest("gallery_items?id=not.is.null", { method: "DELETE", headers: { Prefer: "return=representation" } });
  body = await json(r);
  check(Array.isArray(body) && body.length === 0, "gallery items cannot be deleted");

  r = await rest("posts", { method: "POST", body: JSON.stringify({ title: "x", slug: "rls-check-should-fail" }) });
  check(r.status === 401 || r.status === 403, "posts cannot be created", `HTTP ${r.status}`);

  r = await rest("submissions", {
    method: "POST",
    body: JSON.stringify({ type: "contact", name: "RLS check", email: "rls@example.com", message: "RLS check", status: "new" }),
  });
  check(r.status === 401 || r.status === 403, "visitors can't insert submissions directly (only the server can)", `HTTP ${r.status}`);

  r = await rest("rpc/recent_submission_count", { method: "POST", body: JSON.stringify({ p_ip_hash: "x" }) });
  check(r.status === 401 || r.status === 403 || r.status === 404, "rate-limit counter is server-only", `HTTP ${r.status}`);

  r = await rest("rpc/is_admin", { method: "POST", body: "{}" });
  check((await json(r)) === false, "is_admin() is false for visitors");

  for (const bucket of ["gallery", "blog-images"]) {
    r = await fetch(`${SB}/storage/v1/object/${bucket}/rls-check-should-fail.txt`, {
      method: "POST",
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "image/png" },
      body: "x",
    });
    check(r.status >= 400, `storage upload to "${bucket}" is denied`, `HTTP ${r.status}`);
  }

  r = await fetch(`${SB}/auth/v1/signup`, {
    method: "POST",
    headers: H,
    body: JSON.stringify({ email: `signup-check-${Date.now()}@example.com`, password: "Sup3r-long-password!" }),
  });
  body = await json(r);
  check(!r.ok && /signup_disabled|not allowed/i.test(JSON.stringify(body)), "public sign-up is disabled", JSON.stringify(body)?.slice(0, 100));
}

console.log(`\n== Website ${SITE}`);
{
  const get = (p, init) => fetch(SITE + p, { redirect: "manual", ...init });
  for (const p of ["/", "/about", "/services", "/industries", "/gallery", "/blog", "/request-service", "/contact", "/privacy", "/robots.txt", "/sitemap.xml", "/opengraph-image"]) {
    const r = await get(p);
    check(r.status === 200, `GET ${p} → 200`, `HTTP ${r.status}`);
  }
  let r = await get("/this-page-does-not-exist");
  check(r.status === 404, "unknown page → 404", `HTTP ${r.status}`);
  r = await get("/secured/admin");
  check([302, 303, 307, 308].includes(r.status) && (r.headers.get("location") ?? "").includes("/secured/admin/login"), "/secured/admin redirects to login", `HTTP ${r.status}`);
  r = await get("/api/admin/inbox/export");
  check(r.status === 401, "CSV export requires login", `HTTP ${r.status}`);

  r = await get("/");
  for (const h of ["x-content-type-options", "referrer-policy", "x-frame-options", "strict-transport-security"]) {
    check(r.headers.has(h), `security header ${h}`);
  }
  const html = await r.text();
  check(!html.includes("localhost"), "no localhost URLs in the page (NEXT_PUBLIC_SITE_URL is set)");
  check(html.includes('"@type":"LocalBusiness"'), "LocalBusiness structured data present");

  const robots = await (await get("/robots.txt")).text();
  check(robots.includes(`${SITE}/sitemap.xml`), "robots.txt points at this domain's sitemap");
}

console.log(failed ? `\n${failed} check(s) FAILED` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
