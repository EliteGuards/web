import type { Metadata } from "next";
import { NotFoundContent } from "@/components/site/not-found-content";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** notFound() inside site pages (e.g. a deleted blog post). The (site) layout already provides the header and footer. */
export default function SiteNotFound() {
  return <NotFoundContent />;
}
