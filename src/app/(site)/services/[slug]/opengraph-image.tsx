import { getService, services } from "@content/services";
import { site } from "@content/site";
import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = `${site.name} security service`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  return renderOgImage({ eyebrow: "Security services", title: service?.title ?? site.name });
}
