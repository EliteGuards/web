import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/server";
import type { GalleryItemRow } from "@/lib/supabase/types";

/** Cache tag invalidated whenever an admin uploads, edits, reorders or deletes gallery items. */
export const GALLERY_TAG = "gallery";

/** Most recently added gallery images (home page). Returns [] if the database is unreachable. */
export async function getLatestGalleryItems(limit = 3): Promise<GalleryItemRow[]> {
  "use cache";
  cacheTag(GALLERY_TAG);
  cacheLife("hours");

  try {
    const { data, error } = await createPublicClient()
      .from("gallery_items")
      .select("*")
      .order("created_at", { ascending: false })
      .order("sort_order", { ascending: true })
      .limit(limit);
    if (error) throw error;
    return data ?? [];
  } catch (err) {
    console.error("[getLatestGalleryItems]", err);
    return [];
  }
}

/**
 * Every gallery item in the admin-defined order. Throws on database errors so an
 * outage is never cached as an empty gallery.
 */
export async function getGalleryItems(): Promise<GalleryItemRow[]> {
  "use cache";
  cacheTag(GALLERY_TAG);
  cacheLife("hours");

  const { data, error } = await createPublicClient()
    .from("gallery_items")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw new Error(`[getGalleryItems] ${error.message}`);
  return data ?? [];
}
