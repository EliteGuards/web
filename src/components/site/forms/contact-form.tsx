"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { submitContact } from "@/actions/submissions";
import { contactSchema, type ContactData, type ContactInput } from "@/lib/validation/submissions";
import { Field, Honeypot, controlA11y, inputClass } from "./fields";
import { FormSuccess } from "./form-success";
import { Turnstile, turnstileSiteKey } from "./turnstile";

const emptyValues: ContactInput = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  website: "",
  startedAt: "",
  turnstileToken: "",
};

const CHECK_PENDING = "Please wait a moment while we finish a quick security check, then press send again.";

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  // Bumped after each failed attempt: remounts the widget for a fresh single-use token.
  const [turnstileKey, setTurnstileKey] = useState(0);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: emptyValues,
    mode: "onTouched",
  });

  useEffect(() => {
    if (!submittedEmail) setValue("startedAt", String(Date.now()));
  }, [setValue, submittedEmail]);

  async function onSubmit(values: ContactData) {
    setServerError(null);
    if (turnstileSiteKey && !values.turnstileToken) {
      setServerError(CHECK_PENDING);
      return;
    }
    try {
      const result = await submitContact(values);
      if (result.ok) {
        setSubmittedEmail(values.email);
        return;
      }
      for (const [field, messages] of Object.entries(result.fieldErrors ?? {})) {
        if (messages?.[0]) {
          setError(field as keyof ContactInput, { message: messages[0] }, { shouldFocus: true });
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
        title="Message sent"
        email={submittedEmail}
        steps={["We read every message, usually within one business day.", "The right person on our team replies by email or phone."]}
        resetLabel="Send another message"
        onReset={() => {
          reset(emptyValues);
          setSubmittedEmail(null);
        }}
      />
    );
  }

  const err = (k: keyof ContactInput) => errors[k]?.message;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-5">
      <p className="text-sm text-slate-600">
        Fields marked <span className="text-red-700">*</span> are required.
      </p>

      {serverError && (
        <div role="alert" className=" border border-red-700/40 bg-red-50 p-4 font-medium text-red-800">
          {serverError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="ct-name" label="Full name" required error={err("name")}>
          <input
            {...register("name")}
            {...controlA11y("ct-name", { error: err("name"), required: true })}
            type="text"
            autoComplete="name"
            className={inputClass}
          />
        </Field>
        <Field id="ct-email" label="Email" required error={err("email")}>
          <input
            {...register("email")}
            {...controlA11y("ct-email", { error: err("email"), required: true })}
            type="email"
            autoComplete="email"
            inputMode="email"
            className={inputClass}
          />
        </Field>
        <Field id="ct-phone" label="Phone" error={err("phone")}>
          <input
            {...register("phone")}
            {...controlA11y("ct-phone", { error: err("phone") })}
            type="tel"
            autoComplete="tel"
            className={inputClass}
          />
        </Field>
        <Field id="ct-subject" label="Subject" error={err("subject")}>
          <input
            {...register("subject")}
            {...controlA11y("ct-subject", { error: err("subject") })}
            type="text"
            className={inputClass}
          />
        </Field>
        <Field id="ct-message" label="Message" required error={err("message")} className="sm:col-span-2">
          <textarea
            {...register("message")}
            {...controlA11y("ct-message", { error: err("message"), required: true })}
            rows={6}
            className={inputClass}
          />
        </Field>
      </div>

      <Honeypot website={register("website")} startedAt={register("startedAt")} />

      <Turnstile key={turnstileKey} action="contact" onToken={(t) => setValue("turnstileToken", t)} />

      <p className="text-sm text-slate-600">
        We&apos;ll only use your details to reply to you. See our{" "}
        <Link href="/privacy" className="text-navy-700 underline">
          privacy policy
        </Link>
        .
      </p>

      <button type="submit" disabled={isSubmitting} className="btn btn-accent w-full px-8 sm:w-auto">
        {isSubmitting && <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />}
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
