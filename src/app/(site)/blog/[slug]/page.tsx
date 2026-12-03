import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock } from "lucide-react";
import { site } from "@content/site";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { PostCard } from "@/components/site/post-card";
import { ShareLinks } from "@/components/site/share-links";
import { getPostBySlug, getPublishedSlugs, getRelatedPosts } from "@/lib/data/posts";
import { formatDate } from "@/lib/format";
import { imageUrl, isSvg } from "@/lib/images";
import { blogPostingJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  // Cache Components needs at least one param; the placeholder renders a 404.
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };

  return pageMetadata({
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt || `${post.title}, from the ${site.name} blog.`,
    path: `/blog/${post.slug}`,
    defaultImage: false,
    type: "article",
    publishedTime: post.published_at ?? undefined,
    modifiedTime: post.updated_at,
  });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post.slug, 3);
  const url = `${site.url}/blog/${post.slug}`;

  return (
    <>
      <JsonLd
        data={blogPostingJsonLd({
          title: post.title,
          slug: post.slug,
          description: post.seo_description || post.excerpt,
          image: post.cover_image && !isSvg(post.cover_image) ? imageUrl(post.cover_image, "blog-images") : null,
          publishedAt: post.published_at,
          modifiedAt: post.updated_at,
        })}
      />
      <PageHero
        currentPath={`/blog/${post.slug}`} title={post.title} breadcrumbs={[{ href: "/blog", label: "Blog" }]}>
        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-mist">
          {post.published_at && (
            <span className="inline-flex items-center gap-2">
              <CalendarDays aria-hidden="true" className="size-4 text-accent" />
              <span className="sr-only">Published </span>
              <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
            </span>
          )}
          <span className="inline-flex items-center gap-2">
            <Clock aria-hidden="true" className="size-4 text-accent" />
            {post.readingMinutes} min read
          </span>
        </p>
      </PageHero>

      <article className="container-site max-w-3xl py-12 sm:py-16">
        {post.cover_image && (
          <div className="relative mb-10 aspect-[16/9] overflow-hidden bg-navy-800">
            <Image
              src={imageUrl(post.cover_image, "blog-images")}
              alt={post.cover_image_alt ?? ""}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
              unoptimized={isSvg(post.cover_image)}
              preload
            />
          </div>
        )}

        {post.excerpt && <p className="mb-8 text-xl leading-relaxed text-navy-950">{post.excerpt}</p>}

        {/* Sanitised in getPostBySlug (and when the admin saved it). */}
        <div className="prose-post" dangerouslySetInnerHTML={{ __html: post.content_html ?? "" }} />

        <div className="mt-12 border-t border-slate-200 pt-8">
          <ShareLinks url={url} title={post.title} />
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-slate-50 py-16">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-title" className="h-display text-3xl text-navy-950">
                More articles
              </h2>
              <Link href="/blog" className="font-semibold text-navy-700 hover:underline">
                All articles
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.id}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
