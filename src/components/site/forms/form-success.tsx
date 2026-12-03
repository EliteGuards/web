"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CircleCheck } from "lucide-react";
import { site } from "@content/site";

interface FormSuccessProps {
  title: string;
  email: string;
  steps: string[];
  onReset: () => void;
  resetLabel: string;
}

/** Shown in place of the form after a successful submission. Takes focus so it's announced. */
export function FormSuccess({ title, email, steps, onReset, resetLabel }: FormSuccessProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div role="status" className=" border border-green-700/30 bg-green-50 p-6 sm:p-8">
      <CircleCheck aria-hidden="true" className="size-12 text-green-700" />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 h-display text-3xl text-navy-950 focus:outline-none"
      >
        {title}
      </h2>
      <p className="mt-3 text-lg text-charcoal">
        We&apos;ve sent a confirmation to <strong className="break-all">{email}</strong>. If it
        doesn&apos;t arrive in a few minutes, please check your spam folder.
      </p>
      <h3 className="mt-6 font-bold text-navy-950">What happens next</h3>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-charcoal">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p className="mt-6 text-charcoal">
        Urgent? Call us on{" "}
        <a href={`tel:${site.contact.phoneHref}`} className="font-semibold text-navy-700 underline">
          {site.contact.phone}
        </a>
        .
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-navy">
          Back to home
        </Link>
        <button type="button" onClick={onReset} className="btn border-2 border-navy-950 text-navy-950 hover:bg-slate-100">
          {resetLabel}
        </button>
      </div>
    </div>
  );
}
