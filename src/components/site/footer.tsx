import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { fullAddress, mainNav, mapsUrl, site, type SocialPlatform } from "@content/site";
import { services } from "@content/services";
import { Logo } from "./logo";
import { SocialIcon, socialLabels } from "./social-icons";

/** Cached so the footer stays static under Cache Components; refreshes on deploy/revalidation. */
async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const socials = (Object.entries(site.social) as [SocialPlatform, string][]).filter(
    ([, url]) => url,
  );
  const year = await getCopyrightYear();

  return (
    <footer className="surface-dark mt-auto bg-navy-950 text-mist">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm leading-relaxed">{site.description}</p>
          {site.license && <p className="text-sm text-slate-100">{site.license}</p>}
          {socials.length > 0 && (
            <ul className="flex gap-3" aria-label="Social media">
              {socials.map(([platform, url]) => (
                <li key={platform}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-10 items-center justify-center rounded-full bg-navy-800 text-slate-100 hover:bg-accent hover:text-navy-950"
                  >
                    <SocialIcon platform={platform} className="size-5" />
                    <span className="sr-only">{socialLabels[platform]} (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-labelledby="footer-quick-links">
          <h2 id="footer-quick-links" className="eyebrow mb-4 text-white">
            Quick links
          </h2>
          <ul className="space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/request-service" className="hover:text-accent">
                Request a Security Quote
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-accent">
                Privacy policy
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="eyebrow mb-4 text-white">
            Services
          </h2>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-accent">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow mb-4 text-white">Contact</h2>
          <address className="space-y-3 text-sm not-italic">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-2 hover:text-accent"
            >
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>
                {fullAddress}
                <span className="sr-only"> (view on Google Maps, opens in a new tab)</span>
              </span>
            </a>
            <a href={`tel:${site.contact.phoneHref}`} className="flex gap-2 hover:text-accent">
              <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              {site.contact.phone}
            </a>
            <a href={`mailto:${site.contact.email}`} className="flex gap-2 hover:text-accent">
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              {site.contact.email}
            </a>
          </address>
          <p className="mt-4 text-sm">Operations: {site.hours.operations}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <Link href="/privacy" className="hover:text-accent">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
