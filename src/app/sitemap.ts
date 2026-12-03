import type { MetadataRoute } from "next";
import { industries } from "@content/industries";
import { services } from "@content/services";
import { site } from "@content/site";
import { getSitemapPosts, POSTS_PER_PAGE } from "@/lib/data/posts";

const url = (path: string) => new URL(path, site.url).toString();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getSitemapPosts();
  const latestPost = posts.reduce<string | undefined>(
    (max, p) => (!max || p.updated_at > max ? p.updated_at : max),
    undefined,
  );

  const staticPages: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/about"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/industries"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/gallery"), changeFrequency: "weekly", priority: 0.5 },
    { url: url("/blog"), lastModified: latestPost, changeFrequency: "weekly", priority: 0.6 },
    { url: url("/request-service"), changeFrequency: "yearly", priority: 0.9 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.8 },
    { url: url("/privacy"), changeFrequency: "yearly", priority: 0.2 },
  ];

  const servicePages = services.map((s) => ({
    url: url(`/services/${s.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const industryPages = industries.map((i) => ({
    url: url(`/industries/${i.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const postPages = posts.map((p) => ({
    url: url(`/blog/${p.slug}`),
    lastModified: p.updated_at,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const extraBlogPages = Array.from(
    { length: Math.max(0, Math.ceil(posts.length / POSTS_PER_PAGE) - 1) },
    (_, i) => ({ url: url(`/blog/page/${i + 2}`), changeFrequency: "weekly" as const, priority: 0.3 }),
  );

  return [...staticPages, ...servicePages, ...industryPages, ...postPages, ...extraBlogPages];
}
