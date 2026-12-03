/**
 * App-facing database types.
 *
 * `Database` is generated from the local schema by `npm run db:types`
 * (src/lib/supabase/database.generated.ts). Re-run it after every migration.
 * The row types below narrow text columns that have CHECK constraints
 * (status, type) to string unions.
 */
import type { Database } from "./database.generated";

export type { Database, Json } from "./database.generated";

type Tables = Database["public"]["Tables"];

export type PostStatus = "draft" | "published";
export type SubmissionType = "service_request" | "contact";
export type SubmissionStatus = "new" | "read" | "handled";

export type PostRow = Omit<Tables["posts"]["Row"], "status"> & { status: PostStatus };
export type GalleryItemRow = Tables["gallery_items"]["Row"];
export type SubmissionRow = Omit<Tables["submissions"]["Row"], "type" | "status"> & {
  type: SubmissionType;
  status: SubmissionStatus;
};
export type AdminRow = Tables["admins"]["Row"];

export type PostInsert = Tables["posts"]["Insert"] & { status?: PostStatus };
export type SubmissionInsert = Tables["submissions"]["Insert"] & {
  type: SubmissionType;
  status?: SubmissionStatus;
};
export type GalleryItemInsert = Tables["gallery_items"]["Insert"];
