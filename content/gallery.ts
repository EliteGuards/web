/**
 * Gallery categories. Admins pick from this list when uploading;
 * the public gallery shows a filter button for each category that has images.
 * Add or rename categories here (the `value` is stored in the database).
 */
export const galleryCategories = [
  { value: "corporate", label: "Corporate" },
  { value: "patrol", label: "Mobile patrol" },
  { value: "events", label: "Events" },
  { value: "fire-watch", label: "Fire watch" },
  { value: "industrial", label: "Industrial & construction" },
  { value: "training", label: "Training" },
  { value: "general", label: "General" },
] as const;

export type GalleryCategory = (typeof galleryCategories)[number]["value"];

export function galleryCategoryLabel(value: string): string {
  return (
    galleryCategories.find((c) => c.value === value)?.label ??
    value.charAt(0).toUpperCase() + value.slice(1)
  );
}
