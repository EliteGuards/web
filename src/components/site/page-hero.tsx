import Image from "next/image";
import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "./json-ld";

export interface Crumb {
  href: string;
  label: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Trail before the current page (Home is added automatically). */
  breadcrumbs?: Crumb[];
  /** Path of this page; when set, BreadcrumbList structured data is emitted. */
  currentPath?: string;
  /** Optional background photo (decorative). */
  image?: string;
  /** CSS object-position for the photo, e.g. "center 15%" to keep heads in frame. Defaults to centre. */
  imagePosition?: string;
  /** Short label for the breadcrumb when the title is long. Defaults to the title. */
  crumbLabel?: string;
  /** Smaller heading for long, descriptive titles. */
  compact?: boolean;
  children?: React.ReactNode;
}

/** Dark title band used at the top of inner pages, optionally over a photo. */
export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs = [],
  currentPath,
  image,
  imagePosition,
  crumbLabel = title,
  compact = false,
  children,
}: PageHeroProps) {
  const trail: Crumb[] = [{ href: "/", label: "Home" }, ...breadcrumbs];
  return (
    <section className="surface-dark relative isolate overflow-hidden bg-navy-950 text-white">
      {currentPath && <JsonLd data={breadcrumbJsonLd([...trail, { href: currentPath, label: crumbLabel }])} />}
      {image ? (
        <>
          <Image
            src={image}
            alt=""
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover"
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />
          <div aria-hidden="true" className="photo-scrim absolute inset-0 -z-10" />
        </>
      ) : (
        <div aria-hidden="true" className="hero-pattern absolute inset-0 -z-10" />
      )}
      <div className="container-site pt-12 pb-16 sm:pt-16 sm:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 text-xs font-medium tracking-[0.14em] text-mist uppercase">
            {trail.map((c) => (
              <li key={c.href} className="flex items-center gap-2">
                <Link href={c.href} className="hover:text-accent">
                  {c.label}
                </Link>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
              </li>
            ))}
            <li aria-current="page" className="text-slate-100">
              {crumbLabel}
            </li>
          </ol>
        </nav>
        <div className="mt-14 sm:mt-20">
          {eyebrow && <p className="eyebrow kicker text-accent">{eyebrow}</p>}
          <h1
            className={`h-display mt-4 max-w-4xl text-balance ${
              compact ? "text-4xl sm:text-5xl lg:text-6xl" : "text-5xl sm:text-6xl lg:text-7xl"
            }`}
          >
            {title}
          </h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-100/85">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
