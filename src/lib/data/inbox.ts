import "server-only";
import type { createClient } from "@/lib/supabase/server";
import type { SubmissionRow, SubmissionStatus, SubmissionType } from "@/lib/supabase/types";

type Client = Awaited<ReturnType<typeof createClient>>;

export interface InboxFilters {
  type: SubmissionType | "";
  status: SubmissionStatus | "";
  q: string;
  page: number;
}

const TYPES = ["service_request", "contact"] as const;
const STATUSES = ["new", "read", "handled"] as const;

function first(v: string | string[] | undefined | null): string {
  return (Array.isArray(v) ? v[0] : v) ?? "";
}

/** Parse and validate inbox filters from search params (page or CSV route). */
export function parseInboxFilters(
  params: Record<string, string | string[] | undefined> | URLSearchParams,
): InboxFilters {
  const get = (k: string) =>
    params instanceof URLSearchParams ? params.get(k) ?? "" : first(params[k]);
  const type = get("type");
  const status = get("status");
  const page = Number(get("page"));
  return {
    type: (TYPES as readonly string[]).includes(type) ? (type as SubmissionType) : "",
    status: (STATUSES as readonly string[]).includes(status) ? (status as SubmissionStatus) : "",
    q: get("q").trim().slice(0, 100),
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

/** Query string for the given filters (omits empty values). */
export function inboxQuery(f: Partial<InboxFilters>): string {
  const p = new URLSearchParams();
  if (f.type) p.set("type", f.type);
  if (f.status) p.set("status", f.status);
  if (f.q) p.set("q", f.q);
  if (f.page && f.page > 1) p.set("page", String(f.page));
  const s = p.toString();
  return s ? `?${s}` : "";
}

/** Keep only characters that are safe inside a PostgREST or() filter. */
function searchTerm(q: string): string {
  return q.replace(/[^\p{L}\p{N}\s@.+\-']/gu, " ").replace(/\s+/g, " ").trim();
}

export async function querySubmissions(
  supabase: Client,
  f: InboxFilters,
  opts: { limit: number; offset: number },
): Promise<{ rows: SubmissionRow[]; total: number }> {
  let query = supabase
    .from("submissions")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (f.type) query = query.eq("type", f.type);
  if (f.status) query = query.eq("status", f.status);
  const term = searchTerm(f.q);
  if (term) {
    const like = `%${term}%`;
    query = query.or(
      ["name", "email", "company", "phone", "location", "message", "subject"]
        .map((c) => `${c}.ilike.${like}`)
        .join(","),
    );
  }

  const { data, error, count } = await query.range(opts.offset, opts.offset + opts.limit - 1);
  if (error?.code === "PGRST103") return { rows: [], total: count ?? 0 };
  if (error) throw new Error(error.message);
  return { rows: (data ?? []) as SubmissionRow[], total: count ?? 0 };
}
