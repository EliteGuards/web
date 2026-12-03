import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  /** Builds the URL for a page number. */
  href: (page: number) => string;
}

/** Page numbers with ellipses: 1 … 4 5 6 … 12 */
function pageList(page: number, total: number): (number | "…")[] {
  const pages = new Set([1, total, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  for (const p of sorted) {
    const prev = out[out.length - 1];
    if (typeof prev === "number" && p - prev > 1) out.push("…");
    out.push(p);
  }
  return out;
}

const base =
  "inline-flex min-w-11 h-11 items-center justify-center px-3 font-semibold";

export function Pagination({ page, totalPages, href }: PaginationProps) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-12 flex justify-center">
      <ul className="flex flex-wrap items-center gap-2">
        <li>
          {page > 1 ? (
            <Link href={href(page - 1)} rel="prev" className={`${base} gap-1 border border-slate-200 text-navy-950 hover:bg-slate-100`}>
              <ChevronLeft aria-hidden="true" className="size-4" /> Previous
            </Link>
          ) : (
            <span aria-hidden="true" className={`${base} gap-1 border border-slate-100 text-slate-600/60`}>
              <ChevronLeft className="size-4" /> Previous
            </span>
          )}
        </li>
        {pageList(page, totalPages).map((p, i) =>
          p === "…" ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-slate-600">
              …
            </li>
          ) : (
            <li key={p}>
              <Link
                href={href(p)}
                aria-current={p === page ? "page" : undefined}
                className={`${base} ${
                  p === page ? "bg-navy-950 text-white" : "border border-slate-200 text-navy-950 hover:bg-slate-100"
                }`}
              >
                <span className="sr-only">Page </span>
                {p}
              </Link>
            </li>
          ),
        )}
        <li>
          {page < totalPages ? (
            <Link href={href(page + 1)} rel="next" className={`${base} gap-1 border border-slate-200 text-navy-950 hover:bg-slate-100`}>
              Next <ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          ) : (
            <span aria-hidden="true" className={`${base} gap-1 border border-slate-100 text-slate-600/60`}>
              Next <ChevronRight className="size-4" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}
