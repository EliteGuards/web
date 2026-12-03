import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { BlogListing } from "@/components/site/blog-listing";
import { PageHero } from "@/components/site/page-hero";
import { images } from "@content/images";
import { site } from "@content/site";
import { getPostsPage } from "@/lib/data/posts";
import { pageMetadata } from "@/lib/seo";

function parsePage(raw: string): number | null {
  return /^[1-9]\d{0,3}$/.test(raw) ? Number(raw) : null;
}

export async function generateStaticParams() {
  const { totalPages } = await getPostsPage(1);
  const pages = Array.from({ length: totalPages - 1 }, (_, i) => ({ page: String(i + 2) }));
  // Cache Components requires at least one param. With a single page of posts,
  // "2" is prerendered as a 404 and becomes a real page once there are more posts.
  return pages.length > 0 ? pages : [{ page: "2" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/page/[page]">): Promise<Metadata> {
  const { page } = await params;
  return pageMetadata({
    title: `Security Blog: Page ${page}`,
    description: `More security advice and company news from ${site.name} (page ${page}).`,
    path: `/blog/page/${page}`,
  });
}

export default async function BlogPaginatedPage({ params }: PageProps<"/blog/page/[page]">) {
  const { page: raw } = await params;
  const page = parsePage(raw);
  if (page === null) notFound();
  if (page === 1) permanentRedirect("/blog");

  return (
    <>
      <PageHero
        currentPath={`/blog/page/${page}`}
        image={images.skyline}
        eyebrow="Insights"
        title={`Security blog: page ${page}`}
        breadcrumbs={[{ href: "/blog", label: "Blog" }]}
      />
      <section className="bg-slate-50 py-16">
        <div className="container-site">
          <BlogListing page={page} />
        </div>
      </section>
    </>
  );
}
