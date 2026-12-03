import "server-only";
import type { createClient } from "@/lib/supabase/server";
import type { GalleryItemRow, PostRow, SubmissionRow } from "@/lib/supabase/types";

/**
 * Admin queries. Never cached: they always run with the admin's own session
 * (pass the client returned by requireAdmin()), so RLS still applies.
 */
type Client = Awaited<ReturnType<typeof createClient>>;

export const INBOX_PAGE_SIZE = 25;

export async function getDashboardStats(supabase: Client) {
  const [newSubs, published, drafts, gallery, recent] = await Promise.all([
    supabase.from("submissions").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("status", "draft"),
    supabase.from("gallery_items").select("id", { count: "exact", head: true }),
    supabase
      .from("submissions")
      .select("id, type, name, company, service, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);
  return {
    newSubmissions: newSubs.count ?? 0,
    publishedPosts: published.count ?? 0,
    draftPosts: drafts.count ?? 0,
    galleryImages: gallery.count ?? 0,
    recent: (recent.data ?? []) as Pick<
      SubmissionRow,
      "id" | "type" | "name" | "company" | "service" | "status" | "created_at"
    >[],
  };
}

export async function countNewSubmissions(supabase: Client): Promise<number> {
  const { count } = await supabase
    .from("submissions")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");
  return count ?? 0;
}

export type AdminPostListItem = Pick<
  PostRow,
  "id" | "title" | "slug" | "status" | "published_at" | "updated_at"
>;

export async function listPosts(supabase: Client): Promise<AdminPostListItem[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, slug, status, published_at, updated_at")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as AdminPostListItem[];
}

export async function getPostForEdit(supabase: Client, id: string): Promise<PostRow | null> {
  const { data, error } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data as PostRow | null;
}

export async function listGalleryForAdmin(supabase: Client): Promise<GalleryItemRow[]> {
  const { data, error } = await supabase
    .from("gallery_items")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getSubmission(supabase: Client, id: string): Promise<SubmissionRow | null> {
  const { data, error } = await supabase.from("submissions").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data as SubmissionRow | null;
}
