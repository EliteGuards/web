import { z } from "zod";
import { services } from "@content/services";

/**
 * Shared by the client forms (React Hook Form) and the server actions.
 * Every field is a string in the form; numbers/dates are converted on the server.
 */

export const NOT_SURE = "not-sure";

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.title })),
  { value: NOT_SURE, label: "Not sure yet / need advice" },
];

export const durationOptions = [
  "One-off (single day or event)",
  "Less than 1 month",
  "1–6 months",
  "6–12 months",
  "Ongoing (12 months or more)",
] as const;

const serviceValues = serviceOptions.map((o) => o.value) as [string, ...string[]];

const name = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(120, "Name must be 120 characters or fewer.");

const email = z
  .string()
  .trim()
  .min(1, "Please enter your email address.")
  .max(254, "Email address is too long.")
  .pipe(z.email("Please enter a valid email address."));

const phonePattern = /^[+()\-.\s\d]{7,25}$/;

const optionalText = (max: number, label: string) =>
  z.string().trim().max(max, `${label} must be ${max} characters or fewer.`);

/** Spam-protection fields present on every public form. */
const antiSpam = {
  /** Honeypot: hidden from people, so it must stay empty. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** ms timestamp of when the form was rendered (very fast submits are bots). */
  startedAt: z.string().regex(/^\d{0,16}$/).optional(),
  /** Cloudflare Turnstile token, verified on the server. */
  turnstileToken: z.string().max(2048).optional(),
};

/** "YYYY-MM-DD" for today in UTC, minus one day to allow for time zones. */
function earliestStartDate(): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

export const serviceRequestSchema = z.object({
  name,
  company: optionalText(160, "Company"),
  email,
  phone: z
    .string()
    .trim()
    .min(1, "Please enter a phone number so we can reach you.")
    .regex(phonePattern, "Please enter a valid phone number."),
  service: z.enum(serviceValues, { error: "Please choose a service." }),
  location: z
    .string()
    .trim()
    .min(3, "Please enter the site address or area.")
    .max(300, "Location must be 300 characters or fewer."),
  guardsCount: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || (/^\d+$/.test(v) && Number(v) >= 1 && Number(v) <= 1000),
      "Enter a number between 1 and 1000, or leave blank if unsure.",
    ),
  startDate: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Please enter a valid date.")
    .refine((v) => v === "" || v >= earliestStartDate(), "Start date can't be in the past."),
  duration: z
    .string()
    .refine(
      (v) => v === "" || (durationOptions as readonly string[]).includes(v),
      "Please choose a duration.",
    ),
  message: optionalText(5000, "Message"),
  ...antiSpam,
});

export const contactSchema = z.object({
  name,
  email,
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || phonePattern.test(v), "Please enter a valid phone number."),
  subject: optionalText(200, "Subject"),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a message of at least 10 characters.")
    .max(5000, "Message must be 5000 characters or fewer."),
  ...antiSpam,
});

export type ServiceRequestInput = z.input<typeof serviceRequestSchema>;
export type ServiceRequestData = z.output<typeof serviceRequestSchema>;
export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export function serviceLabel(slug: string | null | undefined): string {
  return serviceOptions.find((o) => o.value === slug)?.label ?? slug ?? "";
}

/** Result returned by the submission server actions. */
export type SubmitResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Record<string, string[] | undefined> };
