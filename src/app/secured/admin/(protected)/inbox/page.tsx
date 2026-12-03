import type { Metadata } from "next";
import Link from "next/link";
import { Download, Search } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { requireAdmin } from "@/lib/auth";
import { INBOX_PAGE_SIZE } from "@/lib/data/admin";
import { inboxQuery, parseInboxFilters, querySubmissions } from "@/lib/data/inbox";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { serviceLabel } from "@/lib/validation/submissions";

export const metadata: Metadata = { title: "Inbox" };

const selectClass = "h-9 rounded-md border border-input bg-background px-3 text-sm";

export default async function InboxPage({ searchParams }: PageProps<"/secured/admin/inbox">) {
  const { supabase } = await requireAdmin();
  const filters = parseInboxFilters(await searchParams);
  const { rows, total } = await querySubmissions(supabase, filters, {
    limit: INBOX_PAGE_SIZE,
    offset: (filters.page - 1) * INBOX_PAGE_SIZE,
  });
  const totalPages = Math.max(1, Math.ceil(total / INBOX_PAGE_SIZE));
  const hasFilters = !!(filters.type || filters.status || filters.q);

  return (
    <>
      <PageHeader
        title="Inbox"
        description={`${total} submission${total === 1 ? "" : "s"}${hasFilters ? " match your filters" : ""}.`}
        actions={
          <Button asChild variant="outline">
            <a href={`/api/admin/inbox/export${inboxQuery({ ...filters, page: 1 })}`} download>
              <Download aria-hidden="true" /> Export CSV
            </a>
          </Button>
        }
      />

      {/* Plain GET form: filters live in the URL and work without JavaScript. */}
      <form method="get" className="mb-6 flex flex-wrap items-end gap-3 rounded-lg border bg-card p-4" role="search" aria-label="Filter submissions">
        <div className="space-y-1">
          <Label htmlFor="f-type">Type</Label>
          <select id="f-type" name="type" defaultValue={filters.type} className={selectClass}>
            <option value="">All types</option>
            <option value="service_request">Service requests</option>
            <option value="contact">Contact messages</option>
          </select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="f-status">Status</Label>
          <select id="f-status" name="status" defaultValue={filters.status} className={selectClass}>
            <option value="">All statuses</option>
            <option value="new">New</option>
            <option value="read">Read</option>
            <option value="handled">Handled</option>
          </select>
        </div>
        <div className="min-w-48 flex-1 space-y-1">
          <Label htmlFor="f-q">Search</Label>
          <Input id="f-q" name="q" type="search" defaultValue={filters.q} placeholder="Name, email, company, message…" />
        </div>
        <Button type="submit">
          <Search aria-hidden="true" /> Apply
        </Button>
        {hasFilters && (
          <Button asChild variant="ghost">
            <Link href="/secured/admin/inbox">Clear</Link>
          </Button>
        )}
      </form>

      {rows.length === 0 ? (
        <p className="rounded-lg border bg-card p-8 text-center text-muted-foreground">
          {hasFilters ? "No submissions match these filters." : "No submissions yet."}
        </p>
      ) : (
        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>From</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="hidden lg:table-cell">Service / subject</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Received</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((s) => (
                <TableRow key={s.id} className={cn(s.status === "new" && "bg-amber-50/60")}>
                  <TableCell className="max-w-xs whitespace-normal">
                    <Link href={`/secured/admin/inbox/${s.id}`} className={cn("hover:underline", s.status === "new" && "font-semibold")}>
                      {s.name}
                    </Link>
                    <span className="block truncate text-xs text-muted-foreground">
                      {s.company ? `${s.company} · ` : ""}
                      {s.email}
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge value={s.type} />
                  </TableCell>
                  <TableCell className="hidden max-w-xs truncate text-muted-foreground lg:table-cell">
                    {s.type === "service_request" ? serviceLabel(s.service) : s.subject || s.message}
                  </TableCell>
                  <TableCell>
                    <StatusBadge value={s.status} />
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    <time dateTime={s.created_at}>{formatDateTime(s.created_at)}</time>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Inbox pages" className="mt-6 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Page {filters.page} of {totalPages}
          </p>
          <div className="flex gap-2">
            {filters.page > 1 ? (
              <Button asChild variant="outline" size="sm">
                <Link href={`/secured/admin/inbox${inboxQuery({ ...filters, page: filters.page - 1 })}`}>Previous</Link>
              </Button>
            ) : (
              <Button variant="outline" size="sm" disabled>Previous</Button>
            )}
            {filters.page < totalPages ? (
              <Button asChild variant="outline" size="sm">
                <Link href={`/secured/admin/inbox${inboxQuery({ ...filters, page: filters.page + 1 })}`}>Next</Link>
              </Button>
            ) : (
              <Button variant="outline" size="sm" disabled>Next</Button>
            )}
          </div>
        </nav>
      )}
    </>
  );
}
