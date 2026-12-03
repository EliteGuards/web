import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { images } from "@content/images";
import { site } from "@content/site";

interface CtaBandProps {
  title?: string;
  text?: string;
  /** Overrides the Request Service link (e.g. to preselect a service). */
  href?: string;
  buttonLabel?: string;
}

export function CtaBand({
  title = "Your security. Our priority.",
  text = "Contact us today to discuss your security needs and request a customized service proposal.",
  href = "/request-service",
  buttonLabel = "Request a Security Quote",
}: CtaBandProps) {
  return (
    <section
      aria-labelledby="cta-band-title"
      className="surface-dark relative isolate overflow-hidden bg-navy-950 text-white"
    >
      <Image src={images.towers} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-60" />
      <div aria-hidden="true" className="photo-scrim absolute inset-0 -z-10" />
      <div className="container-site grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-2xl">
          <h2 id="cta-band-title" className="h-display text-4xl text-balance sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-100/85">{text}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
          <Link href={href} className="btn btn-accent">
            {buttonLabel}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <a
            href={`tel:${site.contact.phoneHref}`}
            className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-slate-100 hover:text-accent"
          >
            <Phone aria-hidden="true" className="size-4 text-accent" />
            Or call {site.contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
