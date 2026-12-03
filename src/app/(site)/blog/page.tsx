import type { Metadata } from "next";
import { images } from "@content/images";
import { site } from "@content/site";
import { BlogListing } from "@/components/site/blog-listing";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Security Tips, Advice & News",
  description: `Practical security advice, industry insight and company news from ${site.name}, a security guard company serving Greater Houston, TX.`,
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        currentPath="/blog"
        image={images.skyline}
        eyebrow="Insights"
        title="Security blog"
        intro="Practical advice on protecting your people, property and events, from the team that does it every day."
      />
      <section className="bg-slate-50 py-16">
        <div className="container-site">
          <BlogListing page={1} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
