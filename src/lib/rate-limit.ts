import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createSubmissionWriter } from "@/lib/supabase/server";

/** Max public form submissions per IP within the window. */
export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MINUTES = 10;

let warnedNoSalt = false;

/** The visitor's IP as reported by the hosting platform (Vercel overwrites these headers). */
export async function getClientIp(): Promise<string | null> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip")?.trim() || null;
}

/** One-way hash of the visitor's IP. Raw IPs are never stored. */
export async function getIpHash(): Promise<string> {
  const ip = (await getClientIp()) ?? "unknown";

  let salt = process.env.RATE_LIMIT_SALT ?? "";
  if (!salt) {
    if (!warnedNoSalt) {
      console.warn("[rate-limit] RATE_LIMIT_SALT is not set; IP hashes are unsalted.");
      warnedNoSalt = true;
    }
    salt = "eliteguard";
  }
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

/**
 * True when this IP has reached the limit. Counted in Postgres so it works across
 * serverless instances. Fails open (allows the submission) if the check itself errors,
 * so a database hiccup never blocks a genuine customer; Turnstile still applies.
 */
export async function isRateLimited(ipHash: string): Promise<boolean> {
  try {
    const { data, error } = await createSubmissionWriter().rpc("recent_submission_count", {
      p_ip_hash: ipHash,
      p_window_minutes: RATE_LIMIT_WINDOW_MINUTES,
    });
    if (error) throw error;
    return (data ?? 0) >= RATE_LIMIT_MAX;
  } catch (err) {
    console.error("[rate-limit] count failed", err);
    return false;
  }
}
