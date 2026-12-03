import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { JSONContent } from "@tiptap/react";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { PostEditor } from "@/components/admin/post-editor";
import { StatusBadge } from "@/components/admin/status-badge";
import { requireAdmin } from "@/lib/auth";
import { getPostForEdit } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Edit post" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function EditPostPage({ params }: PageProps<"/secured/admin/posts/[id]">) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const post = await getPostForEdit(supabase, id);
  if (!post) notFound();

  const json = post.content_json as JSONContent | null;
  const isLive = post.status === "published" && !!post.published_at && post.published_at <= new Date().toISOString();

  return (
    <>
      <Link href="/secured/admin/posts" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft aria-hidden="true" className="size-4" /> All posts
      </Link>
      <PageHeader
        title="Edit post"
        actions={<StatusBadge value={post.status} />}
      />
      <PostEditor
        key={post.updated_at}
        isNew={false}
        liveSlug={isLive ? post.slug : null}
        initialContent={json && typeof json === "object" ? json : post.content_html}
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt ?? "",
          contentJson: post.content_json,
          contentHtml: post.content_html ?? "",
          coverImage: post.cover_image ?? "",
          coverImageAlt: post.cover_image_alt ?? "",
          status: post.status,
          publishedDate: post.published_at?.slice(0, 10) ?? "",
          seoTitle: post.seo_title ?? "",
          seoDescription: post.seo_description ?? "",
        }}
      />
    </>
  );
}
