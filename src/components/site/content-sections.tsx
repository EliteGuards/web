import { Check } from "lucide-react";
import type { ContentSection } from "@content/services";

/** Check-marked bullet list in two columns on wider screens. */
export function CheckList({ items, columns = true }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={`mt-6 grid border-t border-slate-200 ${columns ? "sm:grid-cols-2 sm:gap-x-10" : ""}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 border-b border-slate-200 py-3.5">
          <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-navy-600" />
          <span className="text-charcoal">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Renders the free-form sections of a service or industry page. */
export function ContentSections({ sections, idPrefix }: { sections: ContentSection[]; idPrefix: string }) {
  return (
    <>
      {sections.map((sec, i) => {
        const id = `${idPrefix}-section-${i}`;
        return (
          <section key={sec.title} aria-labelledby={id}>
            <h2 id={id} className="h-display text-3xl text-navy-950 sm:text-4xl">
              {sec.title}
            </h2>
            {sec.paragraphs && (
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-slate-600">
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
            {sec.points && (
              <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {sec.points.map((pt) => (
                  <div key={pt.term} className="border-l-2 border-accent pl-4">
                    <dt className="font-semibold text-navy-950">{pt.term}</dt>
                    <dd className="mt-1 text-slate-600">{pt.text}</dd>
                  </div>
                ))}
              </dl>
            )}
            {sec.listIntro && <p className="mt-6 font-medium text-charcoal">{sec.listIntro}</p>}
            {sec.items && <CheckList items={sec.items} />}
            {sec.after && (
              <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
                {sec.after.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
