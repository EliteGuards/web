import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Info } from "lucide-react";
import { industries } from "@content/industries";
import { getService, services } from "@content/services";
import { ContentSections } from "@/components/site/content-sections";
import { CtaBand } from "@/components/site/cta-band";
import { industryIcons, serviceIcons } from "@/components/site/icons";
import { PageHero } from "@/components/site/page-hero";
import { JsonLd } from "@/components/site/json-ld";
import { FeatureCard } from "@/components/site/service-card";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    defaultImage: false,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = serviceIcons[service.icon];
  const requestHref = `/request-service?service=${service.slug}`;
  const relatedIndustries = industries.filter((i) => i.services.includes(service.slug));
  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: service.title,
          serviceType: service.title,
          description: service.seo.description,
          path: `/services/${service.slug}`,
        })}
      />
      <PageHero
        currentPath={`/services/${service.slug}`}
        eyebrow="Security services"
        image={service.image}
        imagePosition={service.imagePosition}
        title={service.headline}
        crumbLabel={service.title}
        intro={service.tagline}
        compact
        breadcrumbs={[{ href: "/services", label: "Services" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={requestHref} className="btn btn-accent">
            {service.cta.button}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </PageHero>

      <div className="container-site grid gap-14 py-20 sm:py-28 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <div className="min-w-0 space-y-16">
          <section aria-label="Overview" className="space-y-4 text-lg leading-relaxed text-slate-600">
            {service.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          <section aria-labelledby="groups-title">
            <h2 id="groups-title" className="h-display text-3xl text-navy-950 sm:text-4xl">
              {service.groupsTitle}
            </h2>
            <ol className="mt-8 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
              {service.groups.map((g, i) => (
                <li key={g.title} className="bg-white p-6">
                  <p className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="font-display font-bold text-slate-600/60 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg font-semibold text-navy-950">{g.title}</span>
                  </p>
                  {g.intro && <p className="mt-3 text-slate-600">{g.intro}</p>}
                  {g.items.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-600 marker:text-navy-600">
                      {g.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {g.note && <p className="mt-3 text-sm text-slate-600 italic">{g.note}</p>}
                </li>
              ))}
            </ol>
          </section>

          <ContentSections sections={service.sections} idPrefix={service.slug} />

          {service.note && (
            <aside
              aria-label="Important"
              className="flex gap-4 border-l-4 border-accent bg-slate-50 p-6 text-charcoal"
            >
              <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-navy-600" />
              <p>
                <strong className="font-semibold text-navy-950">Important: </strong>
                {service.note}
              </p>
            </aside>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start" aria-label="Request this service">
          <div className="surface-dark border-t-2 border-accent bg-navy-950 p-7 text-white">
            <Icon aria-hidden="true" className="size-8 text-accent" />
            <p className="h-display mt-5 text-3xl">Get a quote for {service.title.toLowerCase()}</p>
            <p className="mt-2 text-mist">Free security assessment and a clear, no-obligation proposal.</p>
            <Link href={requestHref} className="btn btn-accent mt-6 w-full">
              Request this service
            </Link>
          </div>
          {relatedIndustries.length > 0 && (
            <nav aria-labelledby="service-industries" className="border border-slate-200 p-7">
              <p id="service-industries" className="eyebrow text-navy-600">
                Industries we serve
              </p>
              <ul className="mt-4 space-y-3">
                {relatedIndustries.map((ind) => {
                  const IndIcon = industryIcons[ind.icon];
                  return (
                    <li key={ind.slug}>
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="flex items-center gap-2 text-navy-700 hover:underline"
                      >
                        <IndIcon aria-hidden="true" className="size-4 shrink-0" />
                        {ind.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </aside>
      </div>

      <section aria-labelledby="other-services-title" className="bg-slate-50 py-20 sm:py-28">
        <div className="container-site">
          <h2 id="other-services-title" className="h-display text-4xl text-navy-950">
            Other services
          </h2>
          <ul className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((s) => (
              <li key={s.slug}>
                <FeatureCard href={`/services/${s.slug}`} image={s.image} title={s.title} summary={s.summary} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={service.cta.title} text={service.cta.text} href={requestHref} buttonLabel={service.cta.button} />
    </>
  );
}
