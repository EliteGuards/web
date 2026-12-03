"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { GALLERY_TAG } from "@/lib/data/gallery";
import { galleryMetaSchema, newGalleryItemSchema } from "@/lib/validation/admin";
import type { ActionResult } from "./types";

const BUCKET = "gallery";

function refresh() {
  updateTag(GALLERY_TAG);
  revalidatePath("/secured/admin", "layout");
}

/** Save rows for images the browser has already uploaded to Storage. New items go first. */
export async function addGalleryItems(raw: unknown): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const parsed = z.array(newGalleryItemSchema).min(1).max(50).safeParse(raw);
  if (!parsed.success) {
    return { ok: false, message: "Some photos are missing alt text or a category." };
  }

  const { data: first } = await supabase
    .from("gallery_items")
    .select("sort_order")
    .order("sort_order", { ascending: true })
    .limit(1)
    .maybeSingle();
  const start = (first?.sort_order ?? 0) - parsed.data.length;

  const { error } = await supabase.from("gallery_items").insert(
    parsed.data.map((item, i) => ({
      image_path: item.imagePath,
      alt: item.alt,
      caption: item.caption || null,
      category: item.category,
      width: item.width,
      height: item.height,
      sort_order: start + i,
    })),
  );
  if (error) {
    console.error("[addGalleryItems]", error);
    // Don't leave orphaned files behind.
    await supabase.storage.from(BUCKET).remove(parsed.data.map((i) => i.imagePath));
    return { ok: false, message: "Couldn't save the photos. Please try again." };
  }

  refresh();
  return { ok: true };
}

export async function updateGalleryItem(id: string, raw: unknown): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const parsed = galleryMetaSchema.safeParse(raw);
  if (!z.uuid().safeParse(id).success || !parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.success ? undefined : z.flattenError(parsed.error).fieldErrors,
    };
  }
  const { error } = await supabase
    .from("gallery_items")
    .update({ alt: parsed.data.alt, caption: parsed.data.caption || null, category: parsed.data.category })
    .eq("id", id);
  if (error) {
    console.error("[updateGalleryItem]", error);
    return { ok: false, message: "Couldn't save changes. Please try again." };
  }
  refresh();
  return { ok: true };
}

/** Persist a new order. `ids` is the full list in display order. */
export async function reorderGallery(ids: unknown): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const parsed = z.array(z.uuid()).max(2000).safeParse(ids);
  if (!parsed.success) return { ok: false, message: "Invalid order." };

  const results = await Promise.all(
    parsed.data.map((id, index) =>
      supabase.from("gallery_items").update({ sort_order: index }).eq("id", id),
    ),
  );
  const failed = results.find((r) => r.error);
  if (failed?.error) {
    console.error("[reorderGallery]", failed.error);
    return { ok: false, message: "Couldn't save the new order. Please try again." };
  }
  refresh();
  return { ok: true };
}

/** Delete the row and its file in Storage. */
export async function deleteGalleryItem(id: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  if (!z.uuid().safeParse(id).success) return { ok: false, message: "Invalid photo." };

  const { data: item } = await supabase
    .from("gallery_items")
    .select("image_path")
    .eq("id", id)
    .maybeSingle();
  if (!item) return { ok: false, message: "Photo not found." };

  const { error } = await supabase.from("gallery_items").delete().eq("id", id);
  if (error) {
    console.error("[deleteGalleryItem]", error);
    return { ok: false, message: "Couldn't delete the photo. Please try again." };
  }

  // Seed placeholders live in /public and have no Storage file.
  if (item.image_path.startsWith("items/")) {
    const { error: rmError } = await supabase.storage.from(BUCKET).remove([item.image_path]);
    if (rmError) console.error("[deleteGalleryItem] file not removed", rmError);
  }

  refresh();
  return { ok: true };
}
