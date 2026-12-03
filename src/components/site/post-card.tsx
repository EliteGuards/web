import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/lib/data/posts";
import { formatDate } from "@/lib/format";
import { imageUrl, isSvg } from "@/lib/images";

interface PostCardProps {
  post: PostSummary;
  headingLevel?: 2 | 3;
  /** Load the cover eagerly (first card above the fold). */
  preload?: boolean;
}

export function PostCard({ post, headingLevel = 3, preload = false }: PostCardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden border border-slate-200 bg-white transition-colors hover:border-navy-600">
      <div className="relative aspect-[16/10] bg-navy-800">
        {post.cover_image && (
          <Image
            src={imageUrl(post.cover_image, "blog-images")}
            alt={post.cover_image_alt ?? ""}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            unoptimized={isSvg(post.cover_image)}
            preload={preload}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {post.published_at && (
          <time dateTime={post.published_at} className="text-xs font-semibold tracking-[0.14em] text-slate-600 uppercase">
            {formatDate(post.published_at)}
          </time>
        )}
        <Heading className="mt-3 text-xl leading-snug font-semibold text-navy-950">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 group-hover:underline"
          >
            {post.title}
          </Link>
        </Heading>
        {post.excerpt && <p className="mt-2 line-clamp-3 text-slate-600">{post.excerpt}</p>}
      </div>
    </article>
  );
}
