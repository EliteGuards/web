import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getIndustry, industries } from "@content/industries";
import { getService } from "@content/services";
import { CheckList, ContentSections } from "@/components/site/content-sections";
import { CtaBand } from "@/components/site/cta-band";
import { industryIcons, serviceIcons } from "@/components/site/icons";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/site/page-hero";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({
    title: industry.seo.title,
    description: industry.seo.description,
    path: `/industries/${industry.slug}`,
    defaultImage: false,
  });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const Icon = industryIcons[industry.icon];
  const related = industry.services.map(getService).filter((s) => s !== undefined);
  const others = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: industry.headline,
          serviceType: "Security guard services",
          audience: industry.title,
          description: industry.seo.description,
          path: `/industries/${industry.slug}`,
        })}
      />
      <PageHero
        currentPath={`/industries/${industry.slug}`}
        eyebrow="Industries we serve"
        image={industry.image}
        title={industry.headline}
        crumbLabel={industry.title}
        intro={industry.tagline}
        compact
        breadcrumbs={[{ href: "/industries", label: "Industries" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/request-service" className="btn btn-accent">
            {industry.cta.button}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </PageHero>

      <div className="container-site grid gap-14 py-20 sm:py-28 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <div className="min-w-0 space-y-16">
          <section aria-label="Overview" className="space-y-4 text-lg leading-relaxed text-slate-600">
            {industry.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          <section aria-labelledby="offerings-title">
            <h2 id="offerings-title" className="h-display text-3xl text-navy-950 sm:text-4xl">
              {industry.offeringsTitle}
            </h2>
            <CheckList items={industry.offerings} />
          </section>

          <section aria-labelledby="facilities-title">
            <h2 id="facilities-title" className="h-display text-3xl text-navy-950 sm:text-4xl">
              {industry.facilitiesTitle}
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {industry.facilities.map((f) => (
                <li key={f} className="border border-slate-200 bg-slate-50 px-4 py-2 text-charcoal">
                  {f.replace(/\.$/, "")}
                </li>
              ))}
            </ul>
          </section>

          <ContentSections sections={industry.sections} idPrefix={industry.slug} />
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start" aria-label="Request security">
          <div className="surface-dark border-t-2 border-accent bg-navy-950 p-7 text-white">
            <Icon aria-hidden="true" className="size-8 text-accent" />
            <p className="h-display mt-5 text-3xl">Security for {industry.title.toLowerCase()}</p>
            <p className="mt-2 text-mist">Free security assessment and a clear, no-obligation proposal.</p>
            <Link href="/request-service" className="btn btn-accent mt-6 w-full">
              Request a security quote
            </Link>
          </div>
          {related.length > 0 && (
            <nav aria-labelledby="industry-services" className="border border-slate-200 p-7">
              <p id="industry-services" className="eyebrow text-navy-600">
                Related services
              </p>
              <ul className="mt-4 space-y-3">
                {related.map((s) => {
                  const SIcon = serviceIcons[s.icon];
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="flex items-center gap-2 text-navy-700 hover:underline"
                      >
                        <SIcon aria-hidden="true" className="size-4 shrink-0" />
                        {s.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </aside>
      </div>

      <nav aria-labelledby="other-industries-title" className="bg-slate-50 py-16 sm:py-20">
        <div className="container-site">
          <h2 id="other-industries-title" className="h-display text-3xl text-navy-950">
            Other industries we serve
          </h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {others.map((i) => (
              <li key={i.slug}>
                <Link
                  href={`/industries/${i.slug}`}
                  className="inline-flex items-center gap-1.5 border border-navy-950/15 bg-white px-4 py-2 text-sm font-medium text-navy-950 hover:border-navy-950"
                >
                  {i.title}
                  <ArrowUpRight aria-hidden="true" className="size-3.5 text-navy-600" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CtaBand title={industry.cta.title} text={industry.cta.text} buttonLabel={industry.cta.button} />
    </>
  );
}
