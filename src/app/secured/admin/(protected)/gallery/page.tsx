import type { Metadata } from "next";
import { GalleryGridAdmin, type AdminGalleryItem } from "@/components/admin/gallery-grid-admin";
import { GalleryUploader } from "@/components/admin/gallery-uploader";
import { PageHeader } from "@/components/admin/page-header";
import { requireAdmin } from "@/lib/auth";
import { listGalleryForAdmin } from "@/lib/data/admin";
import { imageUrl } from "@/lib/images";

export const metadata: Metadata = { title: "Gallery" };

export default async function AdminGalleryPage() {
  const { supabase } = await requireAdmin();
  const rows = await listGalleryForAdmin(supabase);
  const items: AdminGalleryItem[] = rows.map((r) => ({
    id: r.id,
    url: imageUrl(r.image_path, "gallery"),
    alt: r.alt,
    caption: r.caption,
    category: r.category,
  }));

  return (
    <>
      <PageHeader
        title="Gallery"
        description={`${items.length} photo${items.length === 1 ? "" : "s"}. The order here is the order on the public gallery.`}
      />
      <div className="space-y-8">
        <GalleryUploader />
        <section aria-labelledby="current-photos">
          <h2 id="current-photos" className="mb-3 text-lg font-semibold">Current photos</h2>
          <GalleryGridAdmin items={items} />
        </section>
      </div>
    </>
  );
}
