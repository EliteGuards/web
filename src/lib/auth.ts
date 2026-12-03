import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

/**
 * The signed-in admin for this request, or null. Memoised per request.
 * Verifies the session with Supabase Auth, then checks public.admins via is_admin().
 */
export const getAdmin = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: isAdmin, error } = await supabase.rpc("is_admin");
  if (error || !isAdmin) return null;

  return { user, supabase };
});

/**
 * Use at the top of every admin page, layout, server action and route handler.
 * Redirects to the login page if the visitor isn't a signed-in admin.
 */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/secured/admin/login?error=forbidden");
  return admin;
}

/** Only allow redirects back into the admin area (prevents open redirects). */
export function safeAdminPath(next: string | null | undefined): string {
  if (!next || !next.startsWith("/secured/admin") || next.startsWith("//") || next.startsWith("/secured/admin/login")) {
    return "/secured/admin";
  }
  return next;
}
