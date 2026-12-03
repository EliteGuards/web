import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { PostEditor } from "@/components/admin/post-editor";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  await requireAdmin();
  // The id is chosen up front so images can be uploaded to posts/<id>/ before the first save.
  const id = crypto.randomUUID();

  return (
    <>
      <Link href="/secured/admin/posts" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft aria-hidden="true" className="size-4" /> All posts
      </Link>
      <PageHeader title="New post" />
      <PostEditor
        isNew
        liveSlug={null}
        initialContent={null}
        initial={{
          id,
          title: "",
          slug: "",
          excerpt: "",
          contentJson: null,
          contentHtml: "",
          coverImage: "",
          coverImageAlt: "",
          status: "draft",
          publishedDate: "",
          seoTitle: "",
          seoDescription: "",
        }}
      />
    </>
  );
}
