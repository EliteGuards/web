import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { readingTimeMinutes, sanitizePostHtml } from "@/lib/sanitize";
import { createPublicClient } from "@/lib/supabase/server";
import type { PostRow } from "@/lib/supabase/types";

/**
 * Cache tag invalidated whenever an admin creates, edits or deletes a post.
 * Every function here only sees published posts (enforced by RLS too).
 *
 * Error handling: list/detail functions THROW on database errors so a temporary
 * outage is never cached as "no posts" or a 404; Next keeps serving the last good
 * version. Home page helpers degrade to [] because those sections are optional.
 */
export const POSTS_TAG = "posts";
export const POSTS_PER_PAGE = 9;

export type PostSummary = Pick<
  PostRow,
  "id" | "title" | "slug" | "excerpt" | "cover_image" | "cover_image_alt" | "published_at"
>;

export type PostDetail = PostSummary &
  Pick<PostRow, "content_html" | "seo_title" | "seo_description" | "updated_at"> & {
    readingMinutes: number;
  };

const SUMMARY_COLUMNS = "id, title, slug, excerpt, cover_image, cover_image_alt, published_at";

function publishedPosts() {
  return createPublicClient().from("posts").select(SUMMARY_COLUMNS, { count: "exact" }).eq("status", "published");
}

/** Latest published posts for the home page. Returns [] if the database is unreachable. */
export async function getLatestPosts(limit = 3): Promise<PostSummary[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");

  try {
    const { data, error } = await publishedPosts()
      .order("published_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data ?? [];
  } catch (err) {
    console.error("[getLatestPosts]", err);
    return [];
  }
}

/** One page of published posts, newest first. `page` is 1-based. */
export async function getPostsPage(
  page: number,
): Promise<{ posts: PostSummary[]; total: number; totalPages: number }> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");

  const from = (page - 1) * POSTS_PER_PAGE;
  const { data, error, count } = await publishedPosts()
    .order("published_at", { ascending: false })
    .range(from, from + POSTS_PER_PAGE - 1);
  // PGRST103 = page is past the end. Not an outage: return an empty page (rendered as 404).
  if (error?.code === "PGRST103") return { posts: [], total: 0, totalPages: 1 };
  if (error) throw new Error(`[getPostsPage] ${error.message}`);
  const total = count ?? 0;
  return { posts: data ?? [], total, totalPages: Math.max(1, Math.ceil(total / POSTS_PER_PAGE)) };
}

/** A single published post, or null if it doesn't exist / isn't published. */
export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");

  const { data, error } = await createPublicClient()
    .from("posts")
    .select(`${SUMMARY_COLUMNS}, content_html, seo_title, seo_description, updated_at`)
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(`[getPostBySlug] ${error.message}`);
  if (!data) return null;

  // Sanitised again at render time (it was also sanitised when saved).
  const html = sanitizePostHtml(data.content_html ?? "");
  return { ...data, content_html: html, readingMinutes: readingTimeMinutes(html) };
}

/** Slugs of all published posts (for generateStaticParams). */
export async function getPublishedSlugs(): Promise<string[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");

  const { data, error } = await createPublicClient()
    .from("posts")
    .select("slug")
    .eq("status", "published");
  if (error) throw new Error(`[getPublishedSlugs] ${error.message}`);
  return (data ?? []).map((p) => p.slug);
}

/**
 * Related posts. Posts have no tags yet, so "related" means the most recent
 * other posts.
 */
export async function getRelatedPosts(slug: string, limit = 3): Promise<PostSummary[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");

  const { data, error } = await publishedPosts()
    .neq("slug", slug)
    .order("published_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(`[getRelatedPosts] ${error.message}`);
  return data ?? [];
}

/** Published posts with last-modified dates (sitemap). */
export async function getSitemapPosts(): Promise<{ slug: string; updated_at: string }[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");

  const { data, error } = await createPublicClient()
    .from("posts")
    .select("slug, updated_at")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error) throw new Error(`[getSitemapPosts] ${error.message}`);
  return data ?? [];
}
