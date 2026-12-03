"use server";

import { after } from "next/server";
import { z } from "zod";
import { site } from "@content/site";
import { sendEmail } from "@/lib/email/send";
import { autoReplyEmail, notificationEmail, type SubmissionEmailData } from "@/lib/email/templates";
import { serverEnv } from "@/lib/env";
import { getClientIp, getIpHash, isRateLimited } from "@/lib/rate-limit";
import { createSubmissionWriter } from "@/lib/supabase/server";
import { verifyTurnstile } from "@/lib/turnstile";
import type { SubmissionInsert } from "@/lib/supabase/types";
import {
  contactSchema,
  serviceLabel,
  serviceRequestSchema,
  type SubmitResult,
} from "@/lib/validation/submissions";

/** Submissions faster than this after the form rendered are treated as bots. */
const MIN_FILL_MS = 2500;

const GENERIC_ERROR = `Sorry, something went wrong and your message wasn't sent. Please try again, or call us on ${site.contact.phone}.`;

export async function submitServiceRequest(raw: unknown): Promise<SubmitResult> {
  return handleSubmission(raw, serviceRequestSchema, (d) => ({
    type: "service_request",
    name: d.name,
    email: d.email,
    phone: d.phone,
    company: d.company || null,
    service: d.service,
    location: d.location,
    guardsCount: d.guardsCount ? Number(d.guardsCount) : null,
    startDate: d.startDate || null,
    duration: d.duration || null,
    message: d.message || null,
  }));
}

export async function submitContact(raw: unknown): Promise<SubmitResult> {
  return handleSubmission(raw, contactSchema, (d) => ({
    type: "contact",
    name: d.name,
    email: d.email,
    phone: d.phone || null,
    subject: d.subject || null,
    message: d.message,
  }));
}

/** Looks like spam: filled honeypot or submitted implausibly fast. */
function isLikelyBot(raw: Record<string, unknown>): boolean {
  if (typeof raw.website === "string" && raw.website.length > 0) return true;
  const started = Number(raw.startedAt);
  if (Number.isFinite(started) && started > 0 && Date.now() - started < MIN_FILL_MS) return true;
  return false;
}

async function handleSubmission<S extends z.ZodType<{ turnstileToken?: string }>>(
  raw: unknown,
  schema: S,
  toEmailData: (data: z.output<S>) => SubmissionEmailData,
): Promise<SubmitResult> {
  if (typeof raw !== "object" || raw === null) {
    return { ok: false, message: "Invalid submission." };
  }

  // Pretend success so bots get no signal, but store and send nothing.
  if (isLikelyBot(raw as Record<string, unknown>)) return { ok: true };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check the highlighted fields and try again.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
    };
  }

  // Cloudflare Turnstile: proves a real browser completed the check (fails closed in production).
  if (!(await verifyTurnstile(parsed.data.turnstileToken, await getClientIp()))) {
    return {
      ok: false,
      message: `We couldn't complete the security check. Please try again, or call us on ${site.contact.phone}.`,
    };
  }

  const ipHash = await getIpHash();
  if (await isRateLimited(ipHash)) {
    return {
      ok: false,
      message: `You've sent several messages in a short time. Please wait a few minutes, or call us on ${site.contact.phone}.`,
    };
  }

  const data = toEmailData(parsed.data);
  const serviceName = serviceLabel(data.service);
  const row: SubmissionInsert = {
    type: data.type,
    name: data.name,
    email: data.email,
    phone: data.phone ?? null,
    company: data.company ?? null,
    subject: data.subject ?? null,
    service: data.service ?? null,
    location: data.location ?? null,
    guards_count: data.guardsCount ?? null,
    start_date: data.startDate ?? null,
    duration: data.duration ?? null,
    message: data.message ?? null,
    ip_hash: ipHash,
    status: "new",
  };

  // Only the server can insert submissions (visitors have no direct access), and only
  // after the checks above. No .select(): nothing is read back.
  let error: unknown = null;
  try {
    ({ error } = await createSubmissionWriter().from("submissions").insert(row));
  } catch (err) {
    error = err; // e.g. SUPABASE_SECRET_KEY missing
  }

  if (error) {
    console.error("[submission] insert failed", error);
    // Without a real email provider the fallback below only logs, so the lead would be
    // lost while the visitor is told it was sent. Be honest instead.
    if (!serverEnv.resendApiKey()) return { ok: false, message: GENERIC_ERROR };
    // Don't lose the lead: try to get it to the team by email right now.
    try {
      await sendEmail(notificationEmail(data, serviceName, site.notifyEmail));
    } catch (mailErr) {
      console.error("[submission] fallback notification failed", mailErr);
      return { ok: false, message: GENERIC_ERROR };
    }
  }

  // Emails run after the response is sent, so a slow or failing email provider
  // never delays or breaks the form. Failures are logged; the row is already saved.
  after(async () => {
    const jobs: Promise<void>[] = [sendEmail(autoReplyEmail(data, serviceName))];
    if (!error) jobs.push(sendEmail(notificationEmail(data, serviceName, site.notifyEmail)));
    const results = await Promise.allSettled(jobs);
    for (const r of results) {
      if (r.status === "rejected") console.error("[submission] email failed", r.reason);
    }
  });

  return { ok: true };
}
