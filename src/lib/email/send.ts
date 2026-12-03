import "server-only";
import { Resend } from "resend";
import { serverEnv } from "@/lib/env";

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

let client: Resend | null = null;

/**
 * Sends an email through Resend. Without RESEND_API_KEY (local dev) the email is
 * printed to the server console instead. Throws if Resend reports an error.
 */
export async function sendEmail(msg: EmailMessage): Promise<void> {
  const apiKey = serverEnv.resendApiKey();
  // Strip line breaks from the subject (it may contain user input).
  const subject = msg.subject.replace(/[\r\n]+/g, " ").slice(0, 200);

  if (!apiKey) {
    console.info(
      `\n[email:dev] To: ${msg.to}${msg.replyTo ? ` | Reply-To: ${msg.replyTo}` : ""}\n` +
        `[email:dev] Subject: ${subject}\n${msg.text}\n`,
    );
    return;
  }

  client ??= new Resend(apiKey);
  const { error } = await client.emails.send({
    from: serverEnv.emailFrom(),
    to: msg.to,
    subject,
    html: msg.html,
    text: msg.text,
    replyTo: msg.replyTo,
  });
  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}
