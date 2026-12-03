import Image from "next/image";
import Link from "next/link";
import { site } from "@content/site";

const sizes = {
  /** Main header. Between lg and xl there is no room for the wordmark, so the badge carries the name. */
  header: { badge: "size-16 sm:size-20", text: "text-2xl sm:text-3xl lg:sr-only xl:not-sr-only" },
  /** Footer and login card. */
  lg: { badge: "size-16 sm:size-20", text: "text-2xl sm:text-3xl" },
  /** Narrow spots such as the admin sidebar. */
  md: { badge: "size-12", text: "text-2xl" },
};

/** Badge logo (site.logo) with the wordmark beside it, since the badge text is too small to read at header size. */
export function Logo({ className = "", size = "lg" }: { className?: string; size?: keyof typeof sizes }) {
  const s = sizes[size];
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 text-white ${className}`}
      aria-label={`${site.name} home`}
    >
      {site.logo ? (
        <Image src={site.logo} alt="" width={512} height={512} className={`${s.badge} shrink-0`} preload />
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={`${s.badge} shrink-0`}>
          <path
            d="M12 2 3.5 5.2v6.1c0 5 3.6 9 8.5 10.7 4.9-1.7 8.5-5.7 8.5-10.7V5.2z"
            fill="var(--color-gold)"
          />
        </svg>
      )}
      <span className={`font-display ${s.text} leading-none font-bold tracking-wide whitespace-nowrap uppercase`}>
        Elite <span className="text-gold">Guards</span>
      </span>
    </Link>
  );
}
