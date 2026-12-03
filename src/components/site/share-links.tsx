import { Mail } from "lucide-react";
import { CopyLinkButton } from "./copy-link-button";
import { SocialIcon, WhatsAppIcon } from "./social-icons";

const btn =
  "inline-flex size-11 items-center justify-center rounded-full border border-slate-200 text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-white";

/** Plain share links (no third-party scripts). */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: <SocialIcon platform="linkedin" className="size-5" /> },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, icon: <SocialIcon platform="facebook" className="size-5" /> },
    { label: "Share on X", href: `https://x.com/intent/post?url=${u}&text=${t}`, icon: <SocialIcon platform="x" className="size-4" /> },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, icon: <WhatsAppIcon className="size-5" /> },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="font-semibold text-navy-950">Share this article</p>
      <ul className="flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className={btn}>
              {l.icon}
              <span className="sr-only">{l.label} (opens in a new tab)</span>
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:?subject=${t}&body=${u}`} className={btn}>
            <Mail aria-hidden="true" className="size-5" />
            <span className="sr-only">Share by email</span>
          </a>
        </li>
        <li>
          <CopyLinkButton url={url} className={btn} />
        </li>
      </ul>
    </div>
  );
}
