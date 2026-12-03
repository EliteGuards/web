import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { publicEnv, serverEnv } from "@/lib/env";
import type { Database } from "./types";

/**
 * Cookie-aware client for requests that need the signed-in user (admin pages,
 * admin server actions). Reading cookies makes the caller dynamic.
 */
export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient<Database>(publicEnv.supabaseUrl(), publicEnv.supabaseAnonKey(), {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component: cookies can't be set there.
          // The proxy refreshes the session instead.
        }
      },
    },
  });
}

/**
 * Cookie-free anonymous client for public data (published posts, gallery).
 * Safe to use inside "use cache" functions, and always subject to the public RLS policies.
 */
export function createPublicClient() {
  return createSupabaseClient<Database>(publicEnv.supabaseUrl(), publicEnv.supabaseAnonKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Privileged client using the secret key. BYPASSES RLS, so it is used for exactly
 * one job: saving public form submissions after the spam checks in
 * src/actions/submissions.ts have passed. Never use it for anything a visitor or
 * admin request controls beyond that, and never import it into client code.
 */
export function createSubmissionWriter() {
  return createSupabaseClient<Database>(publicEnv.supabaseUrl(), serverEnv.supabaseSecretKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
