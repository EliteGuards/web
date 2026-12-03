"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { POSTS_TAG } from "@/lib/data/posts";
import { sanitizePostHtml } from "@/lib/sanitize";
import type { Json, PostInsert } from "@/lib/supabase/types";
import { postSchema } from "@/lib/validation/admin";
import type { ActionResult } from "./types";

const BUCKET = "blog-images";
const isStoragePath = (p: string | null | undefined): p is string => !!p && p.startsWith("posts/");

/** Resolve the stored published_at for a post being saved. */
function resolvePublishedAt(
  status: "draft" | "published",
  publishedDate: string,
  existing: string | null,
): string | null {
  if (status === "draft") return existing; // keep the original date if it is re-published later
  const now = new Date();
  if (!publishedDate) return existing ?? now.toISOString();
  if (existing && existing.slice(0, 10) === publishedDate) return existing; // date unchanged
  if (publishedDate === now.toISOString().slice(0, 10)) return now.toISOString();
  return `${publishedDate}T08:00:00.000Z`; // past (back-dated) or future (scheduled)
}

export async function savePost(raw: unknown): Promise<ActionResult> {
  const { supabase } = await requireAdmin();

  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
    };
  }
  const d = parsed.data;

  const { data: existing, error: readError } = await supabase
    .from("posts")
    .select("id, published_at, cover_image")
    .eq("id", d.id)
    .maybeSingle();
  if (readError) return { ok: false, message: "Couldn't load the post. Please try again." };

  const row: PostInsert = {
    id: d.id,
    title: d.title,
    slug: d.slug,
    excerpt: d.excerpt || null,
    content_json: (d.contentJson ?? null) as Json,
    content_html: sanitizePostHtml(d.contentHtml),
    cover_image: d.coverImage || null,
    cover_image_alt: d.coverImage ? d.coverImageAlt : null,
    status: d.status,
    published_at: resolvePublishedAt(d.status, d.publishedDate, existing?.published_at ?? null),
    seo_title: d.seoTitle || null,
    seo_description: d.seoDescription || null,
  };

  const { error } = await supabase.from("posts").upsert(row);
  if (error) {
    if (error.code === "23505") {
      return {
        ok: false,
        message: "Please fix the highlighted fields.",
        fieldErrors: { slug: ["Another post already uses this slug."] },
      };
    }
    console.error("[savePost]", error);
    return { ok: false, message: "Couldn't save the post. Please try again." };
  }

  // Remove the previous cover file if it was replaced or removed.
  if (isStoragePath(existing?.cover_image) && existing.cover_image !== row.cover_image) {
    const { error: rmError } = await supabase.storage.from(BUCKET).remove([existing.cover_image]);
    if (rmError) console.error("[savePost] old cover not removed", rmError);
  }

  updateTag(POSTS_TAG);
  revalidatePath("/secured/admin", "layout");
  return { ok: true };
}

export async function deletePost(id: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  if (!z.uuid().safeParse(id).success) return { ok: false, message: "Invalid post." };

  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) {
    console.error("[deletePost]", error);
    return { ok: false, message: "Couldn't delete the post. Please try again." };
  }

  // Every image uploaded for this post (cover + inline) lives under posts/<id>/.
  const folder = `posts/${id}`;
  const { data: files } = await supabase.storage.from(BUCKET).list(folder, { limit: 1000 });
  if (files && files.length > 0) {
    const { error: rmError } = await supabase.storage
      .from(BUCKET)
      .remove(files.map((f) => `${folder}/${f.name}`));
    if (rmError) console.error("[deletePost] images not removed", rmError);
  }

  updateTag(POSTS_TAG);
  revalidatePath("/secured/admin", "layout");
  return { ok: true };
}
