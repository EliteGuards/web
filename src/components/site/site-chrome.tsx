import { localBusinessJsonLd } from "@/lib/seo";
import { Footer } from "./footer";
import { JsonLd } from "./json-ld";
import { Header } from "./header";
import { TopBar } from "./top-bar";
import { WhatsAppButton } from "./whatsapp-button";

/** Skip link, top bar, header, footer and WhatsApp button around public pages. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <a
        href="#main"
        className="sr-only z-50 bg-accent px-4 py-3 font-semibold text-navy-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      <TopBar />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
