import type { Metadata } from "next";
import { mapsUrl, site } from "@content/site";
import { services } from "@content/services";

interface PageMetaInput {
  title: string;
  description: string;
  /** Path starting with "/", used for canonical and og:url. */
  path: string;
  type?: "website" | "article";
  /** Extra Open Graph fields for articles. */
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  /** Use the title as-is, without the "| Elite Guards" template (home page). */
  absoluteTitle?: boolean;
  /**
   * Add the site-wide default social image. Set false for routes that have their own
   * opengraph-image file (services, blog posts), which Next adds automatically.
   */
  defaultImage?: boolean;
}

/**
 * Complete metadata for a page. Next merges metadata shallowly, so a page that
 * sets `openGraph` replaces the root one entirely; this helper always sets the
 * full object (site name, locale, url) so nothing is lost.
 * Images come from the opengraph-image files (root default, per service, per post).
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex,
  absoluteTitle,
  defaultImage = true,
}: PageMetaInput): Metadata {
  // A page-level openGraph object stops the root opengraph-image being inherited, so add it back.
  const images = defaultImage
    ? [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }]
    : undefined;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: site.name,
      locale: "en",
      title,
      description,
      url: path,
      ...(images ? { images } : {}),
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(images ? { images } : {}) },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Absolute URL for a path on the public site. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

/** schema.org LocalBusiness for the whole site. Empty placeholders are omitted. */
export function localBusinessJsonLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absoluteUrl("/#business"),
    name: site.name,
    description: site.description,
    slogan: site.tagline,
    url: site.url,
    logo: absoluteUrl(site.logo || "/icon.png"),
    image: absoluteUrl("/opengraph-image"),
    telephone: site.contact.phoneHref,
    email: site.contact.email,
    foundingDate: String(site.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      ...(site.address.countryCode ? { addressCountry: site.address.countryCode } : {}),
    },
    ...(site.address.geo
      ? { geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng } }
      : {}),
    hasMap: mapsUrl,
    areaServed: areaServedJsonLd(),
    // Operations run around the clock.
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    ...(sameAs.length ? { sameAs } : {}),
    ...(site.license ? { identifier: site.license } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Security services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.summary,
          url: absoluteUrl(`/services/${s.slug}`),
        },
      })),
    },
  };
}

/** Cities and counties served, as schema.org places (shared by business and service data). */
function areaServedJsonLd() {
  return [
    ...site.address.serviceCities.map((name) => ({
      "@type": "City",
      name: `${name}, ${site.address.region}`,
    })),
    ...site.address.serviceCounties.map((name) => ({
      "@type": "AdministrativeArea",
      name: `${name}, ${site.address.region}`,
    })),
  ];
}

/** schema.org Service for a service or industry page, linked to the business. */
export function serviceJsonLd(s: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  /** Who the service is for, e.g. "Construction Sites". */
  audience?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: absoluteUrl(s.path),
    provider: { "@id": absoluteUrl("/#business") },
    areaServed: areaServedJsonLd(),
    ...(s.audience ? { audience: { "@type": "BusinessAudience", name: s.audience } } : {}),
  };
}

export function breadcrumbJsonLd(trail: { href: string; label: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  };
}

export function blogPostingJsonLd(post: {
  title: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  publishedAt?: string | null;
  modifiedAt?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description ?? undefined,
    url: absoluteUrl(`/blog/${post.slug}`),
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    image: post.image ?? absoluteUrl("/opengraph-image"),
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.modifiedAt ?? post.publishedAt ?? undefined,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": absoluteUrl("/#business") },
  };
}

