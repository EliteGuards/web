"use client";

import { useState, useTransition } from "react";
import { LoaderCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { ActionResult } from "@/actions/types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface ConfirmDeleteProps {
  /** What is being deleted, used in the dialog and the button's accessible name. */
  itemLabel: string;
  description?: string;
  onConfirm: () => Promise<ActionResult>;
  onDeleted?: () => void;
  /** Show a text button instead of an icon button. */
  withText?: boolean;
}

export function ConfirmDelete({ itemLabel, description, onConfirm, onDeleted, withText }: ConfirmDeleteProps) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  function confirm(e: React.MouseEvent) {
    e.preventDefault(); // keep the dialog open until the action finishes
    startTransition(async () => {
      const res = await onConfirm();
      if (res.ok) {
        toast.success("Deleted.");
        setOpen(false);
        onDeleted?.();
      } else {
        toast.error(res.message);
      }
    });
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        {withText ? (
          <Button variant="outline" className="text-destructive hover:text-destructive">
            <Trash2 aria-hidden="true" /> Delete
          </Button>
        ) : (
          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
            <Trash2 aria-hidden="true" />
            <span className="sr-only">Delete {itemLabel}</span>
          </Button>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {itemLabel}?</AlertDialogTitle>
          <AlertDialogDescription>{description ?? "This can't be undone."}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={confirm} disabled={pending} className="bg-destructive text-white hover:bg-destructive/90">
            {pending && <LoaderCircle aria-hidden="true" className="animate-spin" />}
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
