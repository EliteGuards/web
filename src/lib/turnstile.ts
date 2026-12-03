import "server-only";
import { serverEnv } from "@/lib/env";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

let warnedDevSkip = false;

/**
 * Verifies a Cloudflare Turnstile token with Cloudflare. Tokens are single-use and
 * expire after 5 minutes.
 *
 * - Production: fails closed. A missing secret, missing token, bad token or
 *   unreachable Cloudflare all reject the submission.
 * - Development without TURNSTILE_SECRET_KEY: skipped (with a one-time warning),
 *   so the forms work locally before Turnstile is set up.
 */
export async function verifyTurnstile(token: string | undefined, ip: string | null): Promise<boolean> {
  const secret = serverEnv.turnstileSecretKey();

  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      console.error("[turnstile] TURNSTILE_SECRET_KEY is not set; rejecting submission.");
      return false;
    }
    if (!warnedDevSkip) {
      console.warn("[turnstile] TURNSTILE_SECRET_KEY is not set; skipping the check in development.");
      warnedDevSkip = true;
    }
    return true;
  }

  if (!token || token.length > 2048) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  try {
    const res = await fetch(VERIFY_URL, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!data.success) console.warn("[turnstile] rejected", data["error-codes"]);
    return data.success === true;
  } catch (err) {
    console.error("[turnstile] verification request failed", err);
    return false;
  }
}
