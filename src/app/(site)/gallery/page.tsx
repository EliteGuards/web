import type { Metadata } from "next";
import { galleryCategories, galleryCategoryLabel } from "@content/gallery";
import { images } from "@content/images";
import { site } from "@content/site";
import { CtaBand } from "@/components/site/cta-band";
import { GalleryGrid, type GalleryImage } from "@/components/site/gallery-grid";
import { PageHero } from "@/components/site/page-hero";
import { getGalleryItems } from "@/lib/data/gallery";
import { imageUrl, isSvg } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Security Officers at Work",
  description: `Photos of ${site.name} security officers on patrol, at events and in training across Houston and Fort Bend County, Texas.`,
  path: "/gallery",
});

export default async function GalleryPage() {
  const rows = await getGalleryItems();

  const items: GalleryImage[] = rows.map((r) => ({
    id: r.id,
    src: imageUrl(r.image_path, "gallery"),
    alt: r.alt,
    caption: r.caption,
    category: r.category,
    categoryLabel: galleryCategoryLabel(r.category),
    unoptimized: isSvg(r.image_path),
  }));

  // Known categories first (in config order), then any others found in the data.
  const used = new Set(rows.map((r) => r.category));
  const known = galleryCategories.filter((c) => used.has(c.value)).map((c) => ({ value: c.value, label: c.label }));
  const extra = [...used]
    .filter((v) => !galleryCategories.some((c) => c.value === v))
    .map((v) => ({ value: v, label: galleryCategoryLabel(v) }));

  return (
    <>
      <PageHero
        currentPath="/gallery"
        image={images.hero}
        eyebrow="Gallery"
        title="Our team in action"
        intro="A look at our officers, patrols, control room and training, on the job and behind the scenes."
      />
      <section aria-label="Photos" className="py-16">
        <div className="container-site">
          <GalleryGrid items={items} categories={[...known, ...extra]} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
