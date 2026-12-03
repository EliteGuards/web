import "server-only";
import { fullAddress, site } from "@content/site";
import type { EmailMessage } from "./send";

/** A submission as it is emailed (already validated and normalised). */
export interface SubmissionEmailData {
  type: "service_request" | "contact";
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  subject?: string | null;
  service?: string | null;
  location?: string | null;
  guardsCount?: number | null;
  startDate?: string | null;
  duration?: string | null;
  message?: string | null;
}

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const NAVY = "#0e1e36";
const ACCENT = "#f26b1d";

/** Minimal, table-based layout that renders consistently in email clients. */
function layout(title: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#f5f7fa;font-family:Arial,Helvetica,sans-serif;color:#1f2933;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f7fa;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:8px;overflow:hidden;">
<tr><td style="background:${NAVY};padding:20px 24px;">
<span style="font-size:20px;font-weight:bold;letter-spacing:1px;color:#ffffff;text-transform:uppercase;">Elite<span style="color:${ACCENT};">Guard</span></span>
</td></tr>
<tr><td style="padding:24px;font-size:15px;line-height:1.6;">${bodyHtml}</td></tr>
<tr><td style="padding:16px 24px;background:#e9eef3;font-size:12px;color:#4b5a6a;">
${esc(site.name)} · ${esc(fullAddress)}<br>${esc(site.contact.phone)} · ${esc(site.contact.email)}
</td></tr>
</table>
</td></tr></table>
</body></html>`;
}

type Row = [label: string, value: string | number | null | undefined];

function rows(data: SubmissionEmailData, serviceName: string): Row[] {
  return [
    ["Name", data.name],
    ["Company", data.company],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Subject", data.subject],
    ["Service", data.service ? serviceName : null],
    ["Location / site", data.location],
    ["Number of guards", data.guardsCount],
    ["Start date", data.startDate],
    ["Duration", data.duration],
  ];
}

function rowsHtml(list: Row[]): string {
  return list
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#4b5a6a;vertical-align:top;white-space:nowrap;">${esc(k)}</td>` +
        `<td style="padding:6px 0;font-weight:bold;">${esc(String(v))}</td></tr>`,
    )
    .join("");
}

function rowsText(list: Row[]): string {
  return list
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
}

function messageHtml(message?: string | null): string {
  if (!message) return "";
  return `<p style="margin:20px 0 6px;color:#4b5a6a;">Message</p>
<div style="padding:12px 16px;background:#f5f7fa;border-left:4px solid ${ACCENT};white-space:pre-wrap;">${esc(message)}</div>`;
}

/** Internal notification sent to Elite Guards. Reply-To is the customer. */
export function notificationEmail(
  data: SubmissionEmailData,
  serviceName: string,
  to: string,
): EmailMessage {
  const kind = data.type === "service_request" ? "Service request" : "Contact message";
  const subject =
    data.type === "service_request"
      ? `New service request: ${serviceName} from ${data.name}`
      : `New contact message from ${data.name}`;
  const list = rows(data, serviceName);

  return {
    to,
    replyTo: data.email,
    subject,
    html: layout(
      subject,
      `<h1 style="margin:0 0 4px;font-size:20px;color:${NAVY};">${esc(kind)}</h1>
<p style="margin:0 0 16px;color:#4b5a6a;">Submitted through the website. Reply to this email to respond directly.</p>
<table role="presentation" cellpadding="0" cellspacing="0">${rowsHtml(list)}</table>
${messageHtml(data.message)}`,
    ),
    text: `${kind}\n\n${rowsText(list)}${data.message ? `\n\nMessage:\n${data.message}` : ""}\n`,
  };
}

/** Confirmation sent to the customer. */
export function autoReplyEmail(data: SubmissionEmailData, serviceName: string): EmailMessage {
  const firstName = data.name.split(/\s+/)[0] || data.name;
  const isRequest = data.type === "service_request";
  const subject = isRequest
    ? `We've received your request | ${site.name}`
    : `Thanks for contacting ${site.name}`;
  const intro = isRequest
    ? `Thank you for your request for <strong>${esc(serviceName)}</strong>. A member of our team will review the details and contact you within one business day to arrange a site assessment or answer any questions.`
    : `Thank you for your message. A member of our team will get back to you within one business day.`;
  const introText = isRequest
    ? `Thank you for your request for ${serviceName}. A member of our team will review the details and contact you within one business day to arrange a site assessment or answer any questions.`
    : `Thank you for your message. A member of our team will get back to you within one business day.`;
  const list = rows(data, serviceName);

  return {
    to: data.email,
    replyTo: site.contact.email,
    subject,
    html: layout(
      subject,
      `<p style="margin:0 0 16px;">Hi ${esc(firstName)},</p>
<p style="margin:0 0 16px;">${intro}</p>
<p style="margin:0 0 16px;">If your need is urgent, please call us on <a href="tel:${esc(site.contact.phoneHref)}" style="color:${NAVY};font-weight:bold;">${esc(site.contact.phone)}</a>.</p>
<p style="margin:24px 0 6px;color:#4b5a6a;">For your records, here's what you sent us:</p>
<table role="presentation" cellpadding="0" cellspacing="0">${rowsHtml(list)}</table>
${messageHtml(data.message)}
<p style="margin:24px 0 0;">Kind regards,<br><strong>The ${esc(site.name)} team</strong></p>`,
    ),
    text:
      `Hi ${firstName},\n\n${introText}\n\nIf your need is urgent, please call us on ${site.contact.phone}.\n\n` +
      `For your records, here's what you sent us:\n${rowsText(list)}` +
      `${data.message ? `\n\nMessage:\n${data.message}` : ""}\n\nKind regards,\nThe ${site.name} team\n`,
  };
}
