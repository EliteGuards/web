import { site } from "@content/site";
import { getPostBySlug, getPublishedSlugs } from "@/lib/data/posts";
import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = `Article from the ${site.name} blog`;
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: "__none__" }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return renderOgImage({ eyebrow: "Security blog", title: post?.title ?? site.name });
}
