/**
 * Elite Guards — single source of truth for business details.
 *
 * Every value marked `// TODO: PLACEHOLDER` still needs real information
 * from the business. Search the codebase for "TODO: PLACEHOLDER" to find them all.
 *
 * Empty strings ("") are treated as "not provided" and the related UI is hidden
 * (e.g. no WhatsApp button, no social icon, no license line).
 */

export type SocialPlatform = "facebook" | "instagram" | "linkedin" | "x" | "youtube";

export const site = {
  name: "Elite Guards",
  shortName: "Elite Guards",

  /** Main headline and supporting line (from the approved website copy). */
  tagline: "Your Security. Our Priority.",
  subTagline: "Professional Security Solutions You Can Depend On.",

  description:
    "Elite Guards provides licensed, professionally trained unarmed and armed security officers, mobile patrols, personal protection, fire watch and emergency response security across Texas.",

  /**
   * Public site URL, used for canonical links, sitemap and Open Graph.
   * Set NEXT_PUBLIC_SITE_URL in production; on Vercel it falls back to the
   * project's production domain.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  contact: {
    phone: "(832) 612-4741",
    phoneHref: "+18326124741",
    email: "info@useliteguards.com",
    /** WhatsApp number in international format, digits only (e.g. "15550100199"). Empty = button hidden. */
    whatsapp: "", // TODO: PLACEHOLDER
    whatsappMessage: "Hello Elite Guards, I'd like to ask about your security services.",
  },

  address: {
    street: "21138 Albany Landing Lane",
    city: "Richmond",
    region: "TX",
    postalCode: "77407",
    country: "United States",
    /** ISO 3166-1 alpha-2 code used in JSON-LD, e.g. "US", "GB", "NG". */
    countryCode: "US",
    /** Free-text description of the area you cover. */
    serviceArea: "Texas", // TODO: PLACEHOLDER (narrow to cities/regions if needed)
    /** Optional coordinates for JSON-LD. Leave null if unknown. */
    geo: null as { lat: number; lng: number } | null, // TODO: PLACEHOLDER
  },

  /** License or registration number. Empty = hidden. */
  license: "", // TODO: PLACEHOLDER (e.g. "PSA Licence No. 12345")

  hours: {
    office: "Mon–Fri, 8:00am – 6:00pm", // TODO: PLACEHOLDER
    operations: "24 hours a day, 7 days a week",
  },

  /** IANA time zone used for dates and times in the admin panel, e.g. "Africa/Lagos", "Europe/London". */
  timeZone: "America/Chicago",

  foundedYear: 2015, // TODO: PLACEHOLDER

  /** Social profile URLs. Empty = icon hidden. */
  social: {
    facebook: "", // TODO: PLACEHOLDER
    instagram: "", // TODO: PLACEHOLDER
    linkedin: "", // TODO: PLACEHOLDER
    x: "", // TODO: PLACEHOLDER
    youtube: "", // TODO: PLACEHOLDER
  } satisfies Record<SocialPlatform, string>,

  /** Headline numbers shown on the home page. */
  stats: [
    { value: "10+", label: "Years in operation" }, // TODO: PLACEHOLDER
    { value: "250+", label: "Trained officers" }, // TODO: PLACEHOLDER
    { value: "120+", label: "Sites protected" }, // TODO: PLACEHOLDER
    { value: "<15 min", label: "Average response time" }, // TODO: PLACEHOLDER
  ],

  /** Logo image path in /public. Empty = text wordmark is used. */
  logo: "/logo.png",

  /** Where new submission notifications are sent (can be overridden by CONTACT_NOTIFY_EMAIL). */
  notifyEmail: process.env.CONTACT_NOTIFY_EMAIL ?? "info@useliteguards.com",
} as const;

/** Single-line address for display. */
export const fullAddress = [
  site.address.street,
  site.address.city,
  site.address.region,
  site.address.postalCode,
  site.address.country,
]
  .filter(Boolean)
  .join(", ");

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${fullAddress}`,
)}`;

export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  fullAddress,
)}&output=embed`;

export const whatsappUrl = site.contact.whatsapp
  ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`
  : null;

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;
