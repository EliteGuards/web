import { getIndustry, industries } from "@content/industries";
import { site } from "@content/site";
import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = `${site.name} industry security`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  return renderOgImage({ eyebrow: "Industries we serve", title: industry?.title ?? site.name });
}
