import { Mail, Phone } from "lucide-react";
import { site } from "@content/site";

export function TopBar() {
  return (
    <section aria-label="Quick contact" className="surface-dark bg-navy-950 text-sm text-mist">
      <div className="container-site flex min-h-9 flex-wrap items-center justify-end gap-x-6 gap-y-1 py-1.5">
        <a
          href={`tel:${site.contact.phoneHref}`}
          className="inline-flex items-center gap-1.5 hover:text-white"
        >
          <Phone aria-hidden="true" className="size-4 text-accent" />
          <span className="sr-only">Call us: </span>
          {site.contact.phone}
        </a>
        <a
          href={`mailto:${site.contact.email}`}
          className="inline-flex items-center gap-1.5 hover:text-white"
        >
          <Mail aria-hidden="true" className="size-4 text-accent" />
          <span className="sr-only">Email us: </span>
          {site.contact.email}
        </a>
      </div>
    </section>
  );
}
