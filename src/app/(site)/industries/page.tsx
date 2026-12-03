import type { Metadata } from "next";
import { industries } from "@content/industries";
import { images } from "@content/images";
import { site } from "@content/site";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { FeatureCard } from "@/components/site/service-card";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries We Serve",
  description: `${site.name} provides security for commercial, residential, construction, industrial, petrochemical, healthcare, education, retail, hospitality, government and event clients across Texas.`,
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        currentPath="/industries"
        image={images.aerialCity}
        eyebrow="Industries"
        title="Industries we serve"
        intro="Every property, industry and environment has different security requirements. Choose your sector to see how we build coverage around it."
      />
      <section aria-labelledby="all-industries" className="bg-slate-50 py-20 sm:py-28">
        <h2 id="all-industries" className="sr-only">
          All industries
        </h2>
        <ul className="container-site grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li key={ind.slug}>
              <FeatureCard
                href={`/industries/${ind.slug}`}
                image={ind.image}
                title={ind.title}
                summary={ind.summary}
                index={i}
              />
            </li>
          ))}
        </ul>
      </section>
      <CtaBand
        title="Don't see your industry?"
        text="We protect many other kinds of properties too. Tell us what you need and we'll put together a security plan."
        buttonLabel="Request a Security Quote"
      />
    </>
  );
}
