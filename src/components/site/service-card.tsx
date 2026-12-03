import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface FeatureCardProps {
  href: string;
  image: string;
  title: string;
  summary: string;
  /** Position in the list, shown as "01", "02"... */
  index?: number;
}

/** Photo-led card for a service or industry. The whole card is clickable via the stretched link. */
export function FeatureCard({ href, image, title, summary, index }: FeatureCardProps) {
  return (
    <article className="group relative flex h-full flex-col bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-navy-800">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover grayscale-[35%] transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
        />
      </div>
      <div className="flex flex-1 flex-col border-x border-b border-slate-200 p-6 transition-colors group-hover:border-navy-600">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="h-display text-2xl text-navy-950">
            <Link href={href} className="after:absolute after:inset-0">
              {title}
            </Link>
          </h3>
          {index !== undefined && (
            <span aria-hidden="true" className="font-display text-sm font-semibold text-slate-600 tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
        </div>
        <p className="mt-3 flex-1 leading-relaxed text-slate-600">{summary}</p>
        <span
          aria-hidden="true"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700"
        >
          Learn more
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  );
}
