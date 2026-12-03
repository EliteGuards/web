"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";
import { Check, CheckCheck, LoaderCircle, MailOpen } from "lucide-react";
import { toast } from "sonner";
import { deleteSubmission, markSubmissionRead, setSubmissionStatus } from "@/actions/inbox";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SubmissionStatus } from "@/lib/supabase/types";
import { ConfirmDelete } from "./confirm-delete";

const options: { value: SubmissionStatus; label: string; icon: React.ElementType }[] = [
  { value: "new", label: "Mark as new", icon: MailOpen },
  { value: "read", label: "Mark as read", icon: Check },
  { value: "handled", label: "Mark as handled", icon: CheckCheck },
];

export function SubmissionActions({ id, status }: { id: string; status: SubmissionStatus }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const marked = useRef(false);

  // Opening a new submission marks it as read (done here, not during render,
  // so link prefetching can never change a status).
  useEffect(() => {
    if (status !== "new" || marked.current) return;
    marked.current = true;
    markSubmissionRead(id).then((res) => {
      if (res.ok) router.refresh();
    });
  }, [id, status, router]);

  function change(next: SubmissionStatus) {
    startTransition(async () => {
      const res = await setSubmissionStatus(id, next);
      if (res.ok) {
        toast.success("Status updated.");
        router.refresh();
      } else toast.error(res.message);
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Status</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {options
          .filter((o) => o.value !== status)
          .map(({ value, label, icon: Icon }) => (
            <Button key={value} variant="outline" disabled={pending} onClick={() => change(value)}>
              {pending ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : <Icon aria-hidden="true" />}
              {label}
            </Button>
          ))}
        <div className="mt-2 border-t pt-4">
          <ConfirmDelete
            withText
            itemLabel="this submission"
            description="It will be permanently removed from the inbox. Export it first if you need a record."
            onConfirm={() => deleteSubmission(id)}
            onDeleted={() => router.replace("/secured/admin/inbox")}
          />
        </div>
      </CardContent>
    </Card>
  );
}
