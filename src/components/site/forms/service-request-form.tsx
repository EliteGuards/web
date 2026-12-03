"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, LoaderCircle, MessageCircleQuestion, type LucideIcon } from "lucide-react";
import { services } from "@content/services";
import { site } from "@content/site";
import { submitServiceRequest } from "@/actions/submissions";
import {
  NOT_SURE,
  durationOptions,
  serviceRequestSchema,
  type ServiceRequestData,
  type ServiceRequestInput,
} from "@/lib/validation/submissions";
import { serviceIcons } from "../icons";
import { Field, Honeypot, controlA11y, inputClass } from "./fields";
import { FormSuccess } from "./form-success";
import { Turnstile, turnstileSiteKey } from "./turnstile";

const emptyValues: ServiceRequestInput = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  location: "",
  guardsCount: "",
  startDate: "",
  duration: "",
  message: "",
  website: "",
  startedAt: "",
  turnstileToken: "",
};

const CHECK_PENDING = "Please wait a moment while we finish a quick security check, then press send again.";

const serviceTiles: { value: string; label: string; Icon: LucideIcon }[] = [
  ...services.map((s) => ({ value: s.slug, label: s.title, Icon: serviceIcons[s.icon] })),
  { value: NOT_SURE, label: "Not sure yet, I'd like advice", Icon: MessageCircleQuestion },
];

const messageHint = "For example: hours of cover, type of site, specific concerns or past incidents.";

interface Props {
  /** Service slug from ?service=, already validated by the page. */
  defaultService?: string;
  /** Earliest selectable start date (YYYY-MM-DD). */
  minDate: string;
}

export function ServiceRequestForm({ defaultService, minDate }: Props) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  // Bumped after each failed attempt: remounts the widget for a fresh single-use token.
  const [turnstileKey, setTurnstileKey] = useState(0);

  const initialValues = { ...emptyValues, service: defaultService ?? "" };
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ServiceRequestInput, unknown, ServiceRequestData>({
    resolver: zodResolver(serviceRequestSchema),
    defaultValues: initialValues,
    mode: "onTouched",
  });

  // Record when the form became usable (spam timing check on the server).
  useEffect(() => {
    if (!submittedEmail) setValue("startedAt", String(Date.now()));
  }, [setValue, submittedEmail]);

  async function onSubmit(values: ServiceRequestData) {
    setServerError(null);
    if (turnstileSiteKey && !values.turnstileToken) {
      setServerError(CHECK_PENDING);
      return;
    }
    try {
      const result = await submitServiceRequest(values);
      if (result.ok) {
        setSubmittedEmail(values.email);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        return;
      }
      for (const [field, messages] of Object.entries(result.fieldErrors ?? {})) {
        if (messages?.[0]) {
          setError(field as keyof ServiceRequestInput, { message: messages[0] }, { shouldFocus: true });
        }
      }
      setServerError(result.message);
    } catch {
      setServerError("We couldn't reach the server. Please check your connection and try again.");
    }
    // The token was used up by this attempt; fetch a fresh one for the retry.
    setValue("turnstileToken", "");
    setTurnstileKey((k) => k + 1);
  }

  if (submittedEmail) {
    return (
      <FormSuccess
        title="Request received"
        email={submittedEmail}
        steps={[
          "We review your requirements, usually within one business day.",
          "We call you to talk through the details and arrange a free site assessment.",
          "You receive a clear written proposal with no obligation.",
        ]}
        resetLabel="Submit another request"
        onReset={() => {
          reset(initialValues);
          setSubmittedEmail(null);
        }}
      />
    );
  }

  const err = (k: keyof ServiceRequestInput) => errors[k]?.message;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative border border-slate-200 bg-white shadow-[0_24px_48px_-32px_rgb(14_30_54/0.35)]"
      aria-describedby="form-required-note"
    >
      {/* Document header strip */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 bg-navy-950 px-5 py-3 font-mono text-[0.7rem] tracking-[0.18em] text-mist uppercase sm:px-10">
        <span>Assessment request · Form EG-01</span>
        <span id="form-required-note">
          <span className="text-accent">*</span> Required field
        </span>
      </div>

      <Section n="01" id="sec-contact" title="Who we're speaking to" intro="So the right person can call you back.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="sr-name" label="Full name" required error={err("name")}>
            <input
              {...register("name")}
              {...controlA11y("sr-name", { error: err("name"), required: true })}
              type="text"
              autoComplete="name"
              className={inputClass}
            />
          </Field>
          <Field id="sr-company" label="Company / organization" error={err("company")}>
            <input
              {...register("company")}
              {...controlA11y("sr-company", { error: err("company") })}
              type="text"
              autoComplete="organization"
              className={inputClass}
            />
          </Field>
          <Field id="sr-email" label="Email" required error={err("email")}>
            <input
              {...register("email")}
              {...controlA11y("sr-email", { error: err("email"), required: true })}
              type="email"
              autoComplete="email"
              inputMode="email"
              className={inputClass}
            />
          </Field>
          <Field id="sr-phone" label="Phone" required error={err("phone")}>
            <input
              {...register("phone")}
              {...controlA11y("sr-phone", { error: err("phone"), required: true })}
              type="tel"
              autoComplete="tel"
              className={inputClass}
            />
          </Field>
        </div>
      </Section>

      <Section n="02" id="sec-service" title="What you need" intro="Pick the closest match. We'll refine it together.">
        <div
          role="radiogroup"
          aria-labelledby="sr-service-label"
          aria-required="true"
          aria-invalid={err("service") ? true : undefined}
          aria-describedby={err("service") ? "sr-service-error" : undefined}
        >
          <p id="sr-service-label" className="mb-3 font-semibold text-navy-950">
            Service
            <span className="text-red-700" aria-hidden="true">
              {" "}
              *
            </span>
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {serviceTiles.map(({ value, label, Icon }) => {
              const id = `sr-service-${value}`;
              const dashed = value === NOT_SURE;
              return (
                <div key={value} className="relative">
                  <input {...register("service")} type="radio" id={id} value={value} className="peer sr-only" />
                  <label
                    htmlFor={id}
                    className={`flex h-full min-h-16 cursor-pointer items-center gap-3 border px-4 py-3 text-[0.95rem] leading-snug font-semibold text-navy-950 transition-colors hover:border-navy-950 peer-checked:border-navy-950 peer-checked:bg-navy-950 peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy-950 peer-focus-visible:outline-solid peer-checked:[&_svg]:text-accent ${
                      dashed ? "border-dashed border-slate-600/70" : "border-slate-600/40"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-navy-600" />
                    {label}
                  </label>
                </div>
              );
            })}
          </div>
          {err("service") && (
            <p id="sr-service-error" className="mt-2 text-sm font-medium text-red-700">
              {err("service")}
            </p>
          )}
        </div>
      </Section>

      <Section n="03" id="sec-site" title="Where and when" intro="Rough answers are fine. Leave blank anything you're unsure of.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="sr-location" label="Site address or area" required error={err("location")} className="sm:col-span-2">
            <input
              {...register("location")}
              {...controlA11y("sr-location", { error: err("location"), required: true })}
              type="text"
              autoComplete="street-address"
              placeholder="e.g. 1200 Main St, Houston or “Sugar Land area”"
              className={inputClass}
            />
          </Field>
          <Field
            id="sr-guards"
            label="Number of officers"
            hint="Leave blank if you'd like our advice."
            error={err("guardsCount")}
          >
            <input
              {...register("guardsCount")}
              {...controlA11y("sr-guards", { error: err("guardsCount"), hint: "Leave blank if you'd like our advice." })}
              type="number"
              inputMode="numeric"
              min={1}
              max={1000}
              step={1}
              className={inputClass}
            />
          </Field>
          <Field id="sr-start" label="Preferred start date" error={err("startDate")}>
            <input
              {...register("startDate")}
              {...controlA11y("sr-start", { error: err("startDate") })}
              type="date"
              min={minDate}
              className={inputClass}
            />
          </Field>
          <div
            role="radiogroup"
            aria-labelledby="sr-duration-label"
            aria-invalid={err("duration") ? true : undefined}
            aria-describedby={err("duration") ? "sr-duration-error" : undefined}
            className="sm:col-span-2"
          >
            <p id="sr-duration-label" className="mb-2 font-semibold text-navy-950">
              How long do you need cover?<span className="font-normal text-slate-600"> (optional)</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { value: "", label: "Not decided" },
                ...durationOptions.map((d) => ({ value: d, label: d })),
              ].map(({ value, label }, i) => {
                const id = `sr-duration-${i}`;
                return (
                  <div key={label}>
                    <input {...register("duration")} type="radio" id={id} value={value} className="peer sr-only" />
                    <label
                      htmlFor={id}
                      className="inline-flex min-h-11 cursor-pointer items-center border border-slate-600/40 px-3.5 py-2 text-sm font-medium text-navy-950 transition-colors hover:border-navy-950 peer-checked:border-navy-950 peer-checked:bg-navy-950 peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy-950 peer-focus-visible:outline-solid"
                    >
                      {label}
                    </label>
                  </div>
                );
              })}
            </div>
            {err("duration") && (
              <p id="sr-duration-error" className="mt-2 text-sm font-medium text-red-700">
                {err("duration")}
              </p>
            )}
          </div>
        </div>
      </Section>

      <Section n="04" id="sec-details" title="Anything else" intro="The more we know, the more accurate the proposal.">
        <Field id="sr-message" label="Notes for our team" hint={messageHint} error={err("message")}>
          <textarea
            {...register("message")}
            {...controlA11y("sr-message", { error: err("message"), hint: messageHint })}
            rows={5}
            className={inputClass}
          />
        </Field>
      </Section>

      <Honeypot website={register("website")} startedAt={register("startedAt")} />

      {/* Submit bar */}
      <div className="border-t-2 border-navy-950 bg-slate-50 px-5 py-7 sm:px-10">
        {serverError && (
          <div role="alert" className="mb-6 border-l-4 border-red-700 bg-red-50 p-4 font-medium text-red-800">
            {serverError}
          </div>
        )}

        <Turnstile key={turnstileKey} action="service-request" onToken={(t) => setValue("turnstileToken", t)} />

        <div className="mt-2 flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-sm text-slate-600">
            We&apos;ll only use your details to respond to this request. See our{" "}
            <Link href="/privacy" className="text-navy-700 underline">
              privacy policy
            </Link>
            . Urgent?{" "}
            <a href={`tel:${site.contact.phoneHref}`} className="font-semibold whitespace-nowrap text-navy-700 underline">
              Call {site.contact.phone}
            </a>
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-accent group w-full shrink-0 px-8 text-lg sm:w-auto"
          >
            {isSubmitting ? (
              <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
            ) : null}
            {isSubmitting ? "Sending…" : "Send request"}
            {!isSubmitting && (
              <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-0.5" />
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

/** One numbered block of the brief: label column on the left, fields on the right. */
function Section({
  n,
  id,
  title,
  intro,
  children,
}: {
  n: string;
  id: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-10 gap-y-5 border-t border-slate-200 px-5 py-8 first-of-type:border-t-0 sm:px-10 sm:py-10 md:grid-cols-[11rem_1fr]"
    >
      <div>
        <span aria-hidden="true" className="h-display block text-5xl leading-none text-navy-950/15">
          {n}
        </span>
        <h2 id={id} className="h-display mt-2 text-2xl text-balance text-navy-950">
          {title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{intro}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
