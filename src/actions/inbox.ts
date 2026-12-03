"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { submissionStatusSchema } from "@/lib/validation/admin";
import type { ActionResult } from "./types";

export async function setSubmissionStatus(id: string, status: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const s = submissionStatusSchema.safeParse(status);
  if (!z.uuid().safeParse(id).success || !s.success) return { ok: false, message: "Invalid request." };

  const { error } = await supabase.from("submissions").update({ status: s.data }).eq("id", id);
  if (error) {
    console.error("[setSubmissionStatus]", error);
    return { ok: false, message: "Couldn't update the status. Please try again." };
  }
  revalidatePath("/secured/admin", "layout");
  return { ok: true };
}

/** Marks a submission as read if it is still new (called when it is opened). */
export async function markSubmissionRead(id: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  if (!z.uuid().safeParse(id).success) return { ok: false, message: "Invalid request." };
  const { error } = await supabase
    .from("submissions")
    .update({ status: "read" })
    .eq("id", id)
    .eq("status", "new");
  if (error) return { ok: false, message: "Couldn't update the status." };
  revalidatePath("/secured/admin", "layout");
  return { ok: true };
}

export async function deleteSubmission(id: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  if (!z.uuid().safeParse(id).success) return { ok: false, message: "Invalid request." };
  const { error } = await supabase.from("submissions").delete().eq("id", id);
  if (error) {
    console.error("[deleteSubmission]", error);
    return { ok: false, message: "Couldn't delete the submission. Please try again." };
  }
  revalidatePath("/secured/admin", "layout");
  return { ok: true };
}
