/**
 * Environment access with clear errors. Public values are inlined at build time,
 * so they must be read with literal `process.env.NEXT_PUBLIC_*` expressions.
 */

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing environment variable ${name}. See .env.example.`);
  }
  return value;
}

export const publicEnv = {
  supabaseUrl: () => required("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL),
  supabaseAnonKey: () =>
    required("NEXT_PUBLIC_SUPABASE_ANON_KEY", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
};

/** Server-only secrets. Never import this from a client component. */
export const serverEnv = {
  resendApiKey: () => process.env.RESEND_API_KEY ?? "",
  emailFrom: () => process.env.EMAIL_FROM ?? "Elite Guards <onboarding@resend.dev>",
  rateLimitSalt: () => required("RATE_LIMIT_SALT", process.env.RATE_LIMIT_SALT),
  /** Supabase secret key (sb_secret_… or legacy service_role). Bypasses RLS: server only. */
  supabaseSecretKey: () => required("SUPABASE_SECRET_KEY", process.env.SUPABASE_SECRET_KEY),
  turnstileSecretKey: () => process.env.TURNSTILE_SECRET_KEY ?? "",
};
