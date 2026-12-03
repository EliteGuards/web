"use client";

import imageCompression from "browser-image-compression";
import { createClient } from "@/lib/supabase/client";
import type { StorageBucket } from "@/lib/images";

export const ACCEPTED_IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/avif";
/** Largest original an admin may choose. Every image is compressed to about 1 MB before upload; storage rejects anything over 2 MB. */
export const MAX_UPLOAD_MB = 25;
const MAX_INPUT_BYTES = MAX_UPLOAD_MB * 1024 * 1024;

/** Resize to fit within `maxDimension` and re-encode as WebP (runs in a web worker). */
export async function compressImage(file: File, maxDimension = 2000): Promise<File> {
  if (!file.type.startsWith("image/")) throw new Error(`${file.name} is not an image.`);
  if (file.size > MAX_INPUT_BYTES) throw new Error(`${file.name} is larger than ${MAX_UPLOAD_MB} MB. Please choose a smaller image.`);
  const out = await imageCompression(file, {
    maxSizeMB: 1,
    maxWidthOrHeight: maxDimension,
    useWebWorker: true,
    fileType: "image/webp",
    initialQuality: 0.82,
  });
  const name = file.name.replace(/\.[^.]+$/, "") + ".webp";
  return new File([out], name, { type: "image/webp" });
}

export async function imageDimensions(file: Blob): Promise<{ width: number; height: number } | null> {
  try {
    const bmp = await createImageBitmap(file);
    const dims = { width: bmp.width, height: bmp.height };
    bmp.close();
    return dims;
  } catch {
    return null;
  }
}

/** Upload with the signed-in admin's session (Storage RLS allows admins only). */
export async function uploadToStorage(bucket: StorageBucket, path: string, file: File): Promise<void> {
  const { error } = await createClient()
    .storage.from(bucket)
    .upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });
  if (error) throw new Error(`Upload failed: ${error.message}`);
}

/** Random file name: <uuid>.webp */
export function randomFileName(ext = "webp"): string {
  return `${crypto.randomUUID()}.${ext}`;
}
