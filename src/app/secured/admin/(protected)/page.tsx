import type { Metadata } from "next";
import Link from "next/link";
import { FilePlus2, FileText, Images, Inbox, Upload } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { getDashboardStats } from "@/lib/data/admin";
import { formatDateTime } from "@/lib/format";
import { serviceLabel } from "@/lib/validation/submissions";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const { supabase } = await requireAdmin();
  const stats = await getDashboardStats(supabase);

  const cards = [
    { label: "New submissions", value: stats.newSubmissions, href: "/secured/admin/inbox?status=new", icon: Inbox, highlight: stats.newSubmissions > 0 },
    { label: "Published posts", value: stats.publishedPosts, href: "/secured/admin/posts", icon: FileText, note: `${stats.draftPosts} draft${stats.draftPosts === 1 ? "" : "s"}` },
    { label: "Gallery images", value: stats.galleryImages, href: "/secured/admin/gallery", icon: Images },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="An overview of website activity."
        actions={
          <>
            <Button asChild>
              <Link href="/secured/admin/posts/new">
                <FilePlus2 aria-hidden="true" /> New post
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/secured/admin/gallery">
                <Upload aria-hidden="true" /> Upload photos
              </Link>
            </Button>
          </>
        }
      />

      <ul className="grid gap-4 sm:grid-cols-3">
        {cards.map(({ label, value, href, icon: Icon, highlight, note }) => (
          <li key={label}>
            <Link href={href} className="block rounded-xl">
              <Card className={highlight ? "border-amber-400 ring-1 ring-amber-400" : "hover:border-input"}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
                  <Icon aria-hidden="true" className="size-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{value}</p>
                  {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="recent-title" className="mt-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="recent-title" className="text-lg font-semibold">Recent submissions</h2>
          <Link href="/secured/admin/inbox" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
            View inbox
          </Link>
        </div>
        {stats.recent.length === 0 ? (
          <p className="rounded-lg border bg-card p-6 text-muted-foreground">No submissions yet.</p>
        ) : (
          <ul className="divide-y rounded-lg border bg-card">
            {stats.recent.map((s) => (
              <li key={s.id}>
                <Link href={`/secured/admin/inbox/${s.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 hover:bg-muted">
                  <span className={s.status === "new" ? "font-semibold" : ""}>
                    {s.name}
                    {s.company && <span className="text-muted-foreground">, {s.company}</span>}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {s.type === "service_request" ? serviceLabel(s.service) : "Contact message"}
                  </span>
                  <span className="ml-auto flex items-center gap-3">
                    <StatusBadge value={s.status} />
                    <time dateTime={s.created_at} className="text-sm text-muted-foreground">
                      {formatDateTime(s.created_at)}
                    </time>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
