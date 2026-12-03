import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getService } from "@content/services";
import { site } from "@content/site";
import { ServiceRequestForm } from "@/components/site/forms/service-request-form";
import { JsonLd } from "@/components/site/json-ld";
import { NOT_SURE } from "@/lib/validation/submissions";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Request a Free Security Quote",
  description: `Get a free security assessment and quote from ${site.name} in Houston. Tell us what needs protecting and we'll reply within one business day.`,
  path: "/request-service",
});

const nextSteps = [
  {
    when: "Within 1 business day",
    title: "We call you",
    text: "A member of our team talks through the site, the risks and the cover you have in mind.",
  },
  {
    when: "At a time that suits you",
    title: "Free site assessment",
    text: "We look at access points, lighting, blind spots and how people move through the property.",
  },
  {
    when: "After the assessment",
    title: "Written proposal",
    text: "Officer numbers, hours and costs set out in writing. No obligation to go ahead.",
  },
];

export default function RequestServicePage({ searchParams }: PageProps<"/request-service">) {
  return (
    <>
      <section className="surface-dark relative isolate overflow-hidden bg-navy-950 text-white">
        <JsonLd
          data={breadcrumbJsonLd([
            { href: "/", label: "Home" },
            { href: "/request-service", label: "Request a quote" },
          ])}
        />
        <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />

        <div className="container-site pt-10 pb-14 sm:pt-14 sm:pb-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 text-xs font-medium tracking-[0.14em] text-mist uppercase">
              <li className="flex items-center gap-2">
                <Link href="/" className="hover:text-accent">
                  Home
                </Link>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
              </li>
              <li aria-current="page" className="text-slate-100">
                Request a quote
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid items-end gap-10 sm:mt-14 lg:grid-cols-[1fr_24rem] lg:gap-16">
            <div>
              <p className="eyebrow kicker text-accent">Security assessment request</p>
              <h1 className="h-display mt-5 text-5xl text-balance sm:text-6xl lg:text-7xl">
                Tell us what needs protecting.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-100/85">
                A few minutes on this form gets you a free site assessment and a written proposal.
                Every request is read by a person on our team, not a sales queue.
              </p>
            </div>

            <div className="border border-white/15 bg-white/[0.03]">
              <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3 font-mono text-[0.7rem] tracking-[0.18em] text-mist uppercase">
                <span>Operations desk</span>
                <span className="flex items-center gap-2 text-slate-100">
                  <span aria-hidden="true" className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent" />
                  </span>
                  Staffed 24/7
                </span>
              </div>
              <div className="px-5 py-6">
                <p className="text-sm text-mist">Need cover tonight? Skip the form and call.</p>
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="h-display mt-2 block text-4xl text-white hover:text-accent sm:text-5xl"
                >
                  {site.contact.phone}
                </a>
              </div>
              <dl className="grid grid-cols-3 border-t border-white/15 text-center">
                {[
                  ["Reply", "1 business day"],
                  ["Assessment", "Free"],
                  ["Obligation", "None"],
                ].map(([label, value], i) => (
                  <div key={label} className={`px-2 py-4 ${i > 0 ? "border-l border-white/15" : ""}`}>
                    <dt className="font-mono text-[0.65rem] tracking-[0.16em] text-mist uppercase">{label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-slate-50">
        <div className="container-site grid gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-14">
          <section aria-label="Service request form" className="min-w-0">
            <Suspense fallback={<FormSkeleton />}>
              <RequestForm searchParams={searchParams} />
            </Suspense>
          </section>

          <aside aria-labelledby="next-steps-title" className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="next-steps-title" className="eyebrow kicker text-navy-700">
              After you send
            </h2>
            <ol className="relative mt-6 space-y-8 border-l-2 border-navy-950/15 pl-6">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 -left-[2.0625rem] flex size-4 items-center justify-center bg-slate-50"
                  >
                    <span className={`size-2.5 ${i === 0 ? "bg-accent" : "border-2 border-navy-950/40"}`} />
                  </span>
                  <p className="font-mono text-[0.7rem] tracking-[0.14em] text-slate-600 uppercase">{s.when}</p>
                  <p className="h-display mt-1 text-xl text-navy-950">{s.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-600">
              Your details are used only to respond to this request and are never shared or sold.
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}

async function RequestForm({ searchParams }: Pick<PageProps<"/request-service">, "searchParams">) {
  const { service } = await searchParams;
  const slug = typeof service === "string" ? service : undefined;
  const defaultService = slug && (getService(slug) || slug === NOT_SURE) ? slug : undefined;

  // Earliest allowed start date: yesterday in UTC, so no visitor's "today" is blocked.
  const min = new Date();
  min.setUTCDate(min.getUTCDate() - 1);

  return <ServiceRequestForm defaultService={defaultService} minDate={min.toISOString().slice(0, 10)} />;
}

function FormSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse border border-slate-200 bg-white">
      <div className="h-10 bg-navy-950" />
      <div className="space-y-5 p-6 sm:p-10">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-12 bg-slate-100" />
        ))}
        <div className="h-32 bg-slate-100" />
      </div>
    </div>
  );
}
