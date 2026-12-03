import { notFound } from "next/navigation";
import { getPostsPage } from "@/lib/data/posts";
import { Pagination } from "./pagination";
import { PostCard } from "./post-card";

export const blogPageHref = (p: number) => (p === 1 ? "/blog" : `/blog/page/${p}`);

/** Grid of posts for one page of the blog index, with pagination. */
export async function BlogListing({ page }: { page: number }) {
  const { posts, totalPages } = await getPostsPage(page);
  if (page > 1 && posts.length === 0) notFound();

  if (posts.length === 0) {
    return (
      <p className=" border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-lg text-slate-600">
        No articles yet. Check back soon.
      </p>
    );
  }

  return (
    <>
      <h2 className="sr-only">Articles{page > 1 ? `, page ${page} of ${totalPages}` : ""}</h2>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <li key={p.id}>
            <PostCard post={p} preload={page === 1 && i === 0} />
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPages={totalPages} href={blogPageHref} />
    </>
  );
}
