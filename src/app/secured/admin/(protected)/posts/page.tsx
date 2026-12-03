import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, FilePlus2, Pencil } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { PostRowActions } from "@/components/admin/post-row-actions";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { requireAdmin } from "@/lib/auth";
import { listPosts } from "@/lib/data/admin";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = { title: "Blog posts" };

export default async function AdminPostsPage() {
  const { supabase } = await requireAdmin();
  const posts = await listPosts(supabase);

  return (
    <>
      <PageHeader
        title="Blog posts"
        description={`${posts.length} post${posts.length === 1 ? "" : "s"}`}
        actions={
          <Button asChild>
            <Link href="/secured/admin/posts/new">
              <FilePlus2 aria-hidden="true" /> New post
            </Link>
          </Button>
        }
      />

      {posts.length === 0 ? (
        <p className="rounded-lg border bg-card p-8 text-center text-muted-foreground">
          No posts yet. <Link href="/secured/admin/posts/new" className="text-primary underline">Write your first post</Link>.
        </p>
      ) : (
        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Published</TableHead>
                <TableHead className="hidden md:table-cell">Last edited</TableHead>
                <TableHead className="text-right">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="max-w-md whitespace-normal">
                    <Link href={`/secured/admin/posts/${p.id}`} className="font-medium hover:underline">
                      {p.title}
                    </Link>
                    <span className="block text-xs text-muted-foreground">/blog/{p.slug}</span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge value={p.status} />
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {p.status === "published" ? formatDateTime(p.published_at) : "—"}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {formatDateTime(p.updated_at)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      {p.status === "published" && (
                        <Button asChild variant="ghost" size="icon">
                          <Link href={`/blog/${p.slug}`} target="_blank">
                            <ExternalLink aria-hidden="true" />
                            <span className="sr-only">View &ldquo;{p.title}&rdquo; on the site (opens in a new tab)</span>
                          </Link>
                        </Button>
                      )}
                      <Button asChild variant="ghost" size="icon">
                        <Link href={`/secured/admin/posts/${p.id}`}>
                          <Pencil aria-hidden="true" />
                          <span className="sr-only">Edit &ldquo;{p.title}&rdquo;</span>
                        </Link>
                      </Button>
                      <PostRowActions id={p.id} title={p.title} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
}
