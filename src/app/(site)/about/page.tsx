import type { Metadata } from "next";
import Image from "next/image";
import { Eye, HeartHandshake, Scale, ShieldCheck } from "lucide-react";
import { images } from "@content/images";
import { site } from "@content/site";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Our Houston Security Company",
  description: `Meet ${site.name}, a Richmond, TX security company serving Greater Houston: our story, our mission and the values behind every shift.`,
  path: "/about",
});

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    text: "We do what we say, report honestly and protect our clients' confidentiality at all times.",
  },
  {
    icon: Eye,
    title: "Vigilance",
    text: "Good security is about noticing the small things early. We train our officers to stay alert and act quickly.",
  },
  {
    icon: HeartHandshake,
    title: "Respect",
    text: "We treat the public, our clients and our own people with courtesy, even in difficult situations.",
  },
  {
    icon: Scale,
    title: "Accountability",
    text: "Clear post orders, supervision and reporting mean everyone knows who is responsible for what.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        currentPath="/about"
        image={images.skyline}
        eyebrow="About us"
        title={`About ${site.name}`}
        intro="A security company built on trained people, careful planning and straightforward service."
      />

      {/* Story */}
      <section aria-labelledby="story-title" className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <SectionHeading id="story-title" eyebrow="Our story" title="Why we started" align="left" />
            {/* TODO: PLACEHOLDER — adjust the story to match the company's real history. */}
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
              <p>
                {site.name} was founded in {site.foundedYear} with a simple belief: clients deserve
                security officers who are properly trained, properly supervised and genuinely care
                about the places they protect.
              </p>
              <p>
                Too often, security is treated as a box to tick. We set out to do it differently,
                by investing in our people, planning every assignment around the client&apos;s
                actual risks and staying in close contact long after the contract is signed.
              </p>
              <p>
                Today we protect commercial, residential, industrial, construction and private
                clients across {site.address.serviceArea}, with coverage available{" "}
                {site.hours.operations.toLowerCase()}.
              </p>
            </div>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
              <Image
                src={images.handshake}
                alt="Two people shaking hands across a meeting table"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <dl className="grid grid-cols-2 border-l border-slate-200 sm:grid-cols-4">
              {site.stats.map((s) => (
                <div key={s.label} className="flex flex-col border-r border-b border-slate-200 p-4">
                  <dt className="order-2 mt-1 text-xs text-slate-600">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold text-navy-950">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Mission + vision */}
      <section aria-label="Mission and vision" className="surface-dark bg-navy-950 py-20 text-white sm:py-28">
        <div className="container-site grid gap-14 md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/15">
          <div className="md:pr-14">
            <h2 className="eyebrow kicker text-accent">Our mission</h2>
            <p className="h-display mt-6 text-3xl leading-tight text-balance sm:text-4xl">
              To keep people, property and operations safe through well-trained officers,
              thoughtful planning and responsive, honest service.
            </p>
          </div>
          <div className="md:pl-14">
            <h2 className="eyebrow kicker text-accent">Our vision</h2>
            <p className="h-display mt-6 text-3xl leading-tight text-balance sm:text-4xl">
              To be the security partner clients recommend first, known for reliable people and
              the professionalism they bring to every site.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading
            id="values-title"
            eyebrow="What guides us"
            title="Our values"
            intro="Four principles shape how we recruit, train and work with clients."
          />
          <ul className="mt-14 grid border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="border-b border-slate-200 py-8 sm:pr-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0"
              >
                <Icon aria-hidden="true" className="size-6 text-navy-600" />
                <h3 className="mt-5 text-xl font-semibold text-navy-950">{title}</h3>
                <p className="mt-2 text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
