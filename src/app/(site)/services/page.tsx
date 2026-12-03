import type { Metadata } from "next";
import { services } from "@content/services";
import { images } from "@content/images";
import { site } from "@content/site";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { ServiceShowcaseCard } from "@/components/site/service-showcase-card";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Security Guard Services in Houston, TX",
  description: `Unarmed and armed guards, mobile patrol, personal protection, fire watch and emergency response from ${site.name} across Houston and Fort Bend County.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        currentPath="/services"
        image={images.industrial}
        eyebrow="Our services"
        title="Security services"
        intro="Professional, dependable, prevention-focused security for commercial, residential, industrial, construction and private clients across Texas. Choose one service or combine several."
        breadcrumbs={[]}
      />
      {/* Light section between the dark hero and CTA; the cards carry their own dark surface. */}
      <section aria-labelledby="all-services" className="bg-slate-50 py-20 sm:py-28">
        <h2 id="all-services" className="sr-only">
          All services
        </h2>
        <ul className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug}>
              <ServiceShowcaseCard service={s} index={i} />
            </li>
          ))}
        </ul>
      </section>
      <CtaBand
        title="Need a combination of services?"
        text="Every property is different, so we build customized security solutions rather than a one-size-fits-all approach. Tell us about your property and we'll put together a single, coordinated plan."
        buttonLabel="Request a Security Quote"
      />
    </>
  );
}
