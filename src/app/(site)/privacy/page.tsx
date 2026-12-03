import type { Metadata } from "next";
import { fullAddress, site } from "@content/site";
import { PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects personal information submitted through this website.`,
  path: "/privacy",
});

// TODO: PLACEHOLDER — this is a plain-language starting point, not legal advice.
// Have it reviewed against the data protection law that applies where you operate.
const LAST_UPDATED = "13 November 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        currentPath="/privacy" title="Privacy policy" intro={`Last updated: ${LAST_UPDATED}`} />
      <article className="container-site max-w-3xl py-16">
        <div className="prose-legal space-y-10 text-lg leading-relaxed text-slate-600">
          <Section title="Who we are">
            <p>
              This website is operated by {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;),{" "}
              {fullAddress}. If you have any questions about this policy or your information,
              email <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
            </p>
          </Section>

          <Section title="What we collect">
            <p>We only collect information you choose to send us through this website:</p>
            <ul>
              <li>
                <strong>Service request form:</strong> your name, company, email address, phone
                number, the service you&apos;re interested in, site location, number of guards,
                start date, duration and any message you include.
              </li>
              <li>
                <strong>Contact form:</strong> your name, email address, phone number (optional)
                and message.
              </li>
              <li>
                <strong>Technical information:</strong> to prevent spam and abuse, we store a
                one-way hashed version of your IP address with each submission. We cannot use it
                to identify you.
              </li>
            </ul>
            <p>We do not use advertising or tracking cookies.</p>
          </Section>

          <Section title="How we use it">
            <ul>
              <li>To respond to your enquiry and prepare quotes or proposals.</li>
              <li>To send you an email confirming we received your request.</li>
              <li>To provide services you have agreed to buy from us.</li>
              <li>To protect this website from spam and misuse.</li>
            </ul>
            <p>We never sell your information or use it for unrelated marketing.</p>
          </Section>

          <Section title="Who we share it with">
            <p>We use a small number of trusted providers to run this website:</p>
            <ul>
              <li><strong>Supabase:</strong> secure database hosting for form submissions.</li>
              <li><strong>Resend:</strong> sending confirmation and notification emails.</li>
              <li><strong>Vercel:</strong> website hosting.</li>
              <li><strong>Cloudflare Turnstile:</strong> checking that forms are sent by a person, not an automated spam bot.</li>
              <li>
                <strong>Google Maps:</strong> the map on our contact page is provided by Google,
                which may set its own cookies when the map loads.
              </li>
            </ul>
            <p>
              We may also disclose information where the law requires it, for example to the
              police or a regulator.
            </p>
          </Section>

          <Section title="How long we keep it">
            {/* TODO: PLACEHOLDER — confirm retention periods. */}
            <p>
              We keep enquiries for up to 24 months so we can follow up and keep accurate records.
              If you become a client, we keep information for as long as needed to provide the
              service and meet our legal obligations.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              You can ask us to show you, correct or delete the personal information we hold
              about you, or object to how we use it. Email{" "}
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> and we&apos;ll
              respond within 30 days. You may also have the right to complain to your local data
              protection authority.
            </p>
          </Section>

          <Section title="Security">
            <p>
              Submissions are stored in an access-controlled database that only authorised staff
              can view, and data is encrypted in transit. No system is completely secure, but we
              take reasonable steps to protect your information.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              We may update this policy from time to time. The &ldquo;last updated&rdquo; date at
              the top shows when it last changed.
            </p>
          </Section>
        </div>
      </article>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="h-display text-3xl text-navy-950">{title}</h2>
      <div className="mt-3 space-y-4">{children}</div>
    </section>
  );
}
