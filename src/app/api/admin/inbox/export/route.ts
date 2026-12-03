import { NextResponse, type NextRequest } from "next/server";
import { getAdmin } from "@/lib/auth";
import { parseInboxFilters, querySubmissions } from "@/lib/data/inbox";
import { formatDateTime } from "@/lib/format";
import { serviceLabel } from "@/lib/validation/submissions";

const MAX_ROWS = 10_000;

/**
 * Quote a CSV cell. Cells starting with = + - @ (or tab/CR) are prefixed with an
 * apostrophe so spreadsheet apps don't run them as formulas (CSV injection).
 */
function cell(value: unknown): string {
  let s = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const filters = parseInboxFilters(request.nextUrl.searchParams);
  const { rows } = await querySubmissions(admin.supabase, filters, { limit: MAX_ROWS, offset: 0 });

  const header = [
    "Received", "Type", "Status", "Name", "Company", "Email", "Phone", "Subject",
    "Service", "Location", "Guards", "Start date", "Duration", "Message", "ID",
  ];
  const lines = rows.map((s) =>
    [
      formatDateTime(s.created_at),
      s.type === "service_request" ? "Service request" : "Contact",
      s.status,
      s.name,
      s.company,
      s.email,
      s.phone,
      s.subject,
      s.service ? serviceLabel(s.service) : "",
      s.location,
      s.guards_count,
      s.start_date,
      s.duration,
      s.message,
      s.id,
    ]
      .map(cell)
      .join(","),
  );

  // BOM so Excel opens UTF-8 correctly.
  const csv = "﻿" + [header.map(cell).join(","), ...lines].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="eliteguard-submissions-${date}.csv"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
