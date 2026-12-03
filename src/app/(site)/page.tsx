import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { images } from "@content/images";
import { industries } from "@content/industries";
import { services } from "@content/services";
import { site } from "@content/site";
import { CtaBand } from "@/components/site/cta-band";
import { PostCard } from "@/components/site/post-card";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceShowcaseCard } from "@/components/site/service-showcase-card";
import { HeroVideo } from "@/components/site/hero-video";
import { getLatestGalleryItems } from "@/lib/data/gallery";
import { getLatestPosts } from "@/lib/data/posts";
import { imageUrl, isSvg } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `Security Guard Company in Houston, TX | ${site.name}`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const trustPoints = [
  "Licensed, qualified, trained officers",
  "Dependable coverage and accountability",
  "Protection customized to your property",
];

const reasons = [
  {
    title: "Carefully vetted officers",
    text: "Every officer passes background, reference and identity checks before their first shift, and is re-checked regularly.",
  },
  {
    title: "Plans built around your site",
    text: "We start with a site assessment and agree written post orders, so officers know exactly what matters to you.",
  },
  {
    title: "Supervised, around the clock",
    text: "Our control room tracks every post and patrol 24/7, and supervisors carry out unannounced checks.",
  },
  {
    title: "One point of contact",
    text: "You get a named account manager who answers your calls, reviews performance with you and handles changes quickly.",
  },
  {
    title: "Clear, honest reporting",
    text: "Timestamped patrol logs and incident reports mean you always know what happened on site and when.",
  },
  {
    title: "Fast to mobilise",
    text: "Need cover at short notice? We can usually have trained officers on site quickly, including weekends and holidays.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="hero-title"
        className="surface-dark relative isolate overflow-hidden bg-navy-950 text-white"
      >
        {/*
          Below lg the 16:9 video sits above the text at full width, so the whole frame is visible.
          From lg up it fills the hero behind the text.
        */}
        <div className="relative bg-navy-950 lg:absolute lg:inset-0 lg:-z-20">
          <HeroVideo
            src="/elitev-720.mp4"
            mobileSrc="/elitev-480.mp4"
            className="block aspect-video w-full object-cover lg:aspect-auto lg:size-full"
          />
          {/* Fades the video's bottom edge into the navy text area on small screens. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-b from-transparent to-navy-950 lg:hidden"
          />
        </div>
        <div aria-hidden="true" className="photo-scrim absolute inset-0 -z-10 hidden lg:block" />

        <div className="container-site flex flex-col justify-between pt-8 sm:pt-12 lg:min-h-[min(88dvh,52rem)] lg:pt-28">
          <div className="max-w-3xl">
            <h1 id="hero-title">
              {/* The label is part of the heading so search engines read "what + where", not just the slogan. */}
              <span className="eyebrow kicker text-accent">Security guard company · {site.address.serviceArea}</span>
              <span className="h-display mt-6 block text-6xl text-balance sm:text-7xl lg:text-8xl">{site.tagline}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-100/85 sm:text-xl">
              {site.subTagline} Unarmed and armed officers, mobile patrols, personal protection,
              fire watch and emergency response for properties across Houston and Fort Bend County.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/request-service" className="btn btn-accent">
                Request a Security Quote
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 border-b border-white/40 pb-1 font-semibold hover:border-accent hover:text-accent"
              >
                Explore our services
              </Link>
            </div>
            <ul
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-100/80"
              aria-label="Why clients trust us"
            >
              {trustPoints.map((label) => (
                <li key={label} className="flex items-center gap-2">
                  <Check aria-hidden="true" className="size-4 text-accent" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Figures, docked to the bottom of the hero */}
          <dl aria-label="Company figures" className="mt-16 grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
            {site.stats.map((s, i) => (
              <div
                key={s.label}
                className={[
                  "flex flex-col py-6 sm:py-8",
                  i % 2 === 1 ? "border-l border-white/15 pl-6 sm:pl-8" : "",
                  i === 2 ? "lg:border-l lg:border-white/15 lg:pl-8" : "",
                  i >= 2 ? "border-t border-white/15 lg:border-t-0" : "",
                ].join(" ")}
              >
                <dt className="order-2 mt-1 text-sm text-mist">{s.label}</dt>
                <dd className="font-display text-4xl font-bold text-white sm:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Positioning statement */}
      <section aria-labelledby="intro-title" className="py-20 sm:py-28">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-10">
          <p className="eyebrow kicker self-start text-navy-600 lg:col-span-3 lg:pt-3">Our commitment</p>
          <div className="lg:col-span-9">
            <h2 id="intro-title" className="h-display text-4xl text-balance text-navy-950 sm:text-5xl">
              Professional security. Dependable protection. Peace of mind.
            </h2>
            <div className="mt-8 grid gap-6 text-lg leading-relaxed text-slate-600 md:grid-cols-2">
              <p>
                Our mission is to provide dependable security services built around
                professionalism, prevention, vigilance, accountability, and customer satisfaction.
                Every client, property, and environment has different security needs, so we develop
                customized security solutions rather than a one-size-fits-all approach.
              </p>
              <p>
                Whether you need one security officer, an armed security detail, mobile patrol
                coverage, personal protection, fire watch services, or temporary emergency security
                support, we are committed to delivering professional service and dependable
                coverage.
              </p>
            </div>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-navy-700 hover:text-navy-950"
            >
              More about {site.shortName}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        aria-labelledby="services-title"
        className="surface-dark relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-28"
      >
        {/* Faint blueprint grid and an orange glow behind the cards */}
        <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="absolute -top-40 right-[-10%] -z-10 size-[36rem] rounded-full bg-accent/10 blur-3xl"
        />
        <div className="container-site">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="services-title"
              dark
              eyebrow="Services"
              title="Six ways we protect what matters to you"
              intro="From a single officer at the front desk to a personal protection detail, each service is planned around the property and the people we protect."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-white hover:text-accent"
            >
              All services <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.slug}>
                <ServiceShowcaseCard service={s} index={i} />
              </li>
            ))}
            <li className="flex sm:col-span-2 lg:col-span-3">
              <div className="flex w-full flex-col justify-between gap-8 bg-accent p-8 text-navy-950 sm:p-10 lg:flex-row lg:items-center">
                <div>
                  <p className="h-display max-w-xl text-3xl text-balance sm:text-4xl">Not sure which service fits your site?</p>
                  <p className="mt-3 max-w-xl font-medium text-navy-950/85">
                    Tell us about your property and your security concerns. We&apos;ll recommend the
                    right mix and send a customized proposal, free of charge.
                  </p>
                </div>
                <Link href="/request-service" className="btn btn-navy shrink-0 self-start lg:self-auto">
                  Request a security assessment
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Why choose us */}
      <section aria-labelledby="why-title" className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="why-title"
                eyebrow={`Why ${site.shortName}`}
                title="Dependable because of how we work, not what we promise"
              />
              <div className="relative mt-10 aspect-[4/5] overflow-hidden bg-navy-900 sm:aspect-square lg:aspect-[4/5]">
                <Image
                  src={images.controlRoom}
                  alt="Elite Guards operators wearing headsets at CCTV and dispatch screens in the company control room"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[center_40%]"
                />
                <div className="surface-dark absolute inset-x-0 bottom-0 bg-navy-950/90 p-5 text-white backdrop-blur-sm">
                  <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                    Control room
                  </p>
                  <p className="mt-1 text-slate-100">Staffed {site.hours.operations.toLowerCase()}.</p>
                </div>
              </div>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {reasons.map(({ title, text }, i) => (
              <li
                key={title}
                className="grid grid-cols-[3rem_1fr] gap-4 border-t border-slate-200 py-8 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_1fr]"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-2xl font-bold text-slate-600/60 tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-navy-950">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Industries */}
      <section
        aria-labelledby="industries-title"
        className="surface-dark bg-navy-950 py-20 text-white sm:py-28"
      >
        <div className="container-site">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="industries-title"
              eyebrow="Who we protect"
              title="Industries we serve"
              intro="A refinery, a school campus and a hotel lobby carry very different risks. We build coverage around each property, industry and environment."
              dark
            />
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-slate-100 hover:text-accent"
            >
              All industries <ArrowRight aria-hidden="true" className="size-4 text-accent" />
            </Link>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <li key={ind.slug} className={i < 2 ? "col-span-2" : ""}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group relative block h-full min-h-44 overflow-hidden bg-navy-800 sm:min-h-56"
                >
                  <Image
                    src={ind.image}
                    alt=""
                    fill
                    sizes={i < 2 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                    className="object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div aria-hidden="true" className="photo-scrim-bottom absolute inset-0" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 sm:p-5">
                    <span
                      className={`font-semibold text-white ${i < 2 ? "h-display text-2xl sm:text-3xl" : ""}`}
                    >
                      {ind.title}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 shrink-0 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LatestGallery />
      <LatestPosts />

      <CtaBand />
    </>
  );
}

async function LatestGallery() {
  const items = await getLatestGalleryItems(3);
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="gallery-title" className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="gallery-title" eyebrow="On the job" title="From the field" />
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 font-semibold text-navy-700 hover:text-navy-950"
          >
            View gallery <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-3">
          {items.map((item) => (
            <li key={item.id}>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-800">
                  <Image
                    src={imageUrl(item.image_path, "gallery")}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                    unoptimized={isSvg(item.image_path)}
                  />
                </div>
                {item.caption && (
                  <figcaption className="mt-3 text-sm text-slate-600">{item.caption}</figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

async function LatestPosts() {
  const posts = await getLatestPosts(3);
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="posts-title" className="border-t border-slate-200 py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="posts-title" eyebrow="Insights" title="Latest from the blog" />
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-semibold text-navy-700 hover:text-navy-950"
          >
            All articles <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.id}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
