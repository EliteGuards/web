import Link from "next/link";

/** 404 body. Wrapped in SiteChrome by app/not-found.tsx; used bare inside (site) pages. */
export function NotFoundContent() {
  return (
    <section className="surface-dark hero-pattern bg-navy-950 text-white">
      <div className="container-site py-28 text-center">
        <p className="eyebrow text-accent">Error 404</p>
        <h1 className="mt-3 h-display text-4xl sm:text-5xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-mist">
          The page you&apos;re looking for has moved or doesn&apos;t exist.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-accent">
            Back to home
          </Link>
          <Link href="/contact" className="btn btn-outline-light">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
