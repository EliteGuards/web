import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { images } from "@content/images";
import { fullAddress, mapsEmbedUrl, mapsUrl, site, whatsappUrl } from "@content/site";
import { ContactForm } from "@/components/site/forms/contact-form";
import { PageHero } from "@/components/site/page-hero";
import { WhatsAppIcon } from "@/components/site/social-icons";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Our Houston Security Team",
  description: `Call ${site.contact.phone}, email ${site.contact.email} or message ${site.name} in Richmond, TX. Our operations desk is staffed 24/7.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        currentPath="/contact"
        image={images.towers}
        eyebrow="Contact"
        title="Contact us"
        intro="Questions about our services, an existing contract or a job with us? Get in touch. For urgent security needs, please call."
      />

      <div className="container-site grid gap-12 py-20 lg:grid-cols-[22rem_1fr]">
        {/* Details */}
        <section aria-labelledby="details-title">
          <h2 id="details-title" className="h-display text-3xl text-navy-950">
            Contact details
          </h2>
          <address className="mt-6 space-y-5 not-italic">
            <ContactRow icon={<Phone className="size-5" />} label="Phone">
              <a href={`tel:${site.contact.phoneHref}`} className="text-navy-700 hover:underline">
                {site.contact.phone}
              </a>
            </ContactRow>
            <ContactRow icon={<Mail className="size-5" />} label="Email">
              <a href={`mailto:${site.contact.email}`} className="break-all text-navy-700 hover:underline">
                {site.contact.email}
              </a>
            </ContactRow>
            {whatsappUrl && (
              <ContactRow icon={<WhatsAppIcon className="size-5" />} label="WhatsApp">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-navy-700 hover:underline">
                  Chat with us<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </ContactRow>
            )}
            <ContactRow icon={<MapPin className="size-5" />} label="Office">
              <span className="text-charcoal">{fullAddress}</span>
              <br />
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-navy-700 hover:underline">
                Get directions<span className="sr-only"> (Google Maps, opens in a new tab)</span>
              </a>
            </ContactRow>
            <ContactRow icon={<Clock className="size-5" />} label="Hours">
              <span className="text-charcoal">Office: {site.hours.office}</span>
              <br />
              <span className="text-charcoal">Operations: {site.hours.operations}</span>
            </ContactRow>
          </address>

          <div className="surface-dark mt-8 bg-navy-950 p-6 text-white">
            <p className="font-bold">Need security for a site or event?</p>
            <p className="mt-1 text-sm text-mist">Use our request form for a faster, more accurate quote.</p>
            <Link href="/request-service" className="btn btn-accent mt-4 w-full">
              Request Service
            </Link>
          </div>
        </section>

        <div className="space-y-12">
          {/* Contact form */}
          <section aria-labelledby="message-title">
            <h2 id="message-title" className="h-display text-3xl text-navy-950">
              Send us a message
            </h2>
            <div className="mt-4">
              <ContactForm />
            </div>
          </section>

          {/* Map */}
          <section aria-labelledby="map-title">
            <h2 id="map-title" className="h-display text-3xl text-navy-950">
              Find us
            </h2>
            <div className="mt-4 aspect-[16/10] overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                src={mapsEmbedUrl}
                title={`Map showing the location of ${site.name}`}
                className="size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span aria-hidden="true" className="inline-flex size-11 shrink-0 items-center justify-center bg-navy-950 text-accent">
        {icon}
      </span>
      <div>
        <p className="text-sm font-semibold text-slate-600">{label}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </div>
  );
}
