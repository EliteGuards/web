import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@content/services";
import { serviceIcons } from "./icons";

/**
 * Premium card for a service on dark sections: photo, icon badge, outlined index number,
 * the service's main areas of coverage and an animated call to action.
 * The whole card is clickable via the stretched title link.
 */
export function ServiceShowcaseCard({ service, index }: { service: Service; index: number }) {
  const Icon = serviceIcons[service.icon];
  const href = `/services/${service.slug}`;
  const areas = service.groups.slice(0, 3).map((g) => g.title);

  return (
    <article className="surface-dark group relative isolate flex h-full flex-col overflow-hidden bg-navy-900 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-20px_rgb(242_107_29/0.45)] hover:ring-accent/60 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Accent bar that sweeps in on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
      />

      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-navy-900 via-navy-900/40 to-navy-950/10"
        />
        <span
          aria-hidden="true"
          className="font-display absolute top-4 right-5 text-6xl leading-none font-bold text-transparent tabular-nums [-webkit-text-stroke:1.5px_rgb(255_255_255/0.55)] transition-colors duration-300 group-hover:[-webkit-text-stroke-color:var(--color-accent)]"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col px-6 pb-6 sm:px-7 sm:pb-7">
        <div className="-mt-8 flex size-16 items-center justify-center bg-accent text-navy-950 shadow-lg ring-4 ring-navy-900 transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transition-none">
          <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
        </div>

        <h3 className="h-display mt-5 text-2xl text-white sm:text-[1.7rem]">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {service.title}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-mist">{service.summary}</p>

        <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-slate-100/85">
          {areas.map((a) => (
            <li key={a} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-accent" />
              {a}
            </li>
          ))}
        </ul>

        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-3 pt-7 text-sm font-semibold tracking-wide text-white uppercase"
        >
          Explore service
          <span className="flex size-9 items-center justify-center rounded-full border border-white/25 transition duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-navy-950">
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </span>
      </div>
    </article>
  );
}
