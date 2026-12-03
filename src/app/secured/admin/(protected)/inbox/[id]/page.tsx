import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { SubmissionActions } from "@/components/admin/submission-actions";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { getSubmission } from "@/lib/data/admin";
import { formatDateTime } from "@/lib/format";
import { serviceLabel } from "@/lib/validation/submissions";

export const metadata: Metadata = { title: "Submission" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function SubmissionPage({ params }: PageProps<"/secured/admin/inbox/[id]">) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const s = await getSubmission(supabase, id);
  if (!s) notFound();

  const isRequest = s.type === "service_request";
  const fields: [string, React.ReactNode][] = [
    ["Name", s.name],
    ["Company", s.company],
    ["Email", <a key="e" href={`mailto:${s.email}`} className="text-primary underline">{s.email}</a>],
    ["Phone", s.phone && <a key="p" href={`tel:${s.phone.replace(/[^\d+]/g, "")}`} className="text-primary underline">{s.phone}</a>],
    ["Subject", s.subject],
    ["Service", isRequest ? serviceLabel(s.service) : null],
    ["Site / location", s.location],
    ["Number of guards", s.guards_count],
    ["Start date", s.start_date],
    ["Duration", s.duration],
    ["Received", formatDateTime(s.created_at)],
  ];

  const replySubject = encodeURIComponent(
    isRequest ? `Your ${serviceLabel(s.service)} request` : `Re: ${s.subject || "your message"}`,
  );

  return (
    <>
      <Link href="/secured/admin/inbox" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft aria-hidden="true" className="size-4" /> Inbox
      </Link>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{s.name}</h1>
        <StatusBadge value={s.type} />
        <StatusBadge value={s.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Details</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[10rem_1fr]">
                {fields
                  .filter(([, v]) => v !== null && v !== undefined && v !== "")
                  .map(([k, v]) => (
                    <div key={k} className="contents">
                      <dt className="text-sm text-muted-foreground">{k}</dt>
                      <dd className="font-medium break-words">{v}</dd>
                    </div>
                  ))}
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Message</CardTitle>
            </CardHeader>
            <CardContent>
              {s.message ? (
                <p className="whitespace-pre-wrap break-words">{s.message}</p>
              ) : (
                <p className="text-muted-foreground">No message.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Respond</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Button asChild>
                <a href={`mailto:${s.email}?subject=${replySubject}`}>
                  <Mail aria-hidden="true" /> Reply by email
                </a>
              </Button>
              {s.phone && (
                <Button asChild variant="outline">
                  <a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}>
                    <Phone aria-hidden="true" /> Call {s.phone}
                  </a>
                </Button>
              )}
            </CardContent>
          </Card>
          <SubmissionActions id={s.id} status={s.status} />
        </div>
      </div>
    </>
  );
}
