import type { UseFormRegisterReturn } from "react-hook-form";

export const inputClass =
  // Border at 70% keeps ~3.4:1 against white (WCAG 1.4.11 non-text contrast).
  "block w-full border border-slate-600/70 bg-white px-3.5 py-2.5 text-base text-charcoal " +
  "placeholder:text-slate-600/80 hover:border-slate-600 " +
  "aria-[invalid=true]:border-red-700 aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-red-700 " +
  "disabled:cursor-not-allowed disabled:bg-slate-100";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

/** Label, control, hint and error message, wired together for screen readers. */
export function Field({ id, label, required, hint, error, className = "", children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-navy-950">
        {label}
        {required ? (
          <span className="text-red-700" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-slate-600"> (optional)</span>
        )}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate-600">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

/** aria attributes for a control rendered inside <Field>. */
export function controlA11y(id: string, opts: { error?: string; hint?: string; required?: boolean }) {
  const describedBy = [opts.hint && `${id}-hint`, opts.error && `${id}-error`]
    .filter(Boolean)
    .join(" ");
  return {
    id,
    "aria-invalid": opts.error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    "aria-required": opts.required || undefined,
  } as const;
}

/**
 * Spam trap. Hidden from sighted users and screen readers; bots that fill
 * every input give themselves away.
 */
export function Honeypot({
  website,
  startedAt,
}: {
  website: UseFormRegisterReturn;
  startedAt: UseFormRegisterReturn;
}) {
  return (
    <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" tabIndex={-1} autoComplete="off" {...website} />
      </label>
      <input type="hidden" {...startedAt} />
    </div>
  );
}
