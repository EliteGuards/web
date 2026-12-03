export type StorageBucket = "blog-images" | "gallery";

/**
 * Resolve an image path stored in the database to a URL.
 *  - "/seed/x.svg" (leading slash): a file in /public (seed placeholders)
 *  - "https://...": already absolute
 *  - anything else: a path inside the given Supabase Storage bucket
 */
export function imageUrl(path: string, bucket: StorageBucket): string {
  if (path.startsWith("/") || /^https?:\/\//.test(path)) return path;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `${base}/storage/v1/object/public/${bucket}/${encoded}`;
}

/** SVGs skip the next/image optimiser (used only by seed placeholders). */
export function isSvg(path: string): boolean {
  return path.toLowerCase().endsWith(".svg");
}
