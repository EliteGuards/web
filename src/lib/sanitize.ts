import "server-only";
import sanitizeHtml from "sanitize-html";

/**
 * Allow-list for blog post HTML produced by the Tiptap editor.
 * Used when an admin saves a post AND again when the post is rendered.
 */
const options: sanitizeHtml.IOptions = {
  allowedTags: [
    "p", "br", "h2", "h3", "h4", "strong", "em", "s", "u", "code", "pre",
    "blockquote", "hr", "ul", "ol", "li", "a", "img",
  ],
  allowedAttributes: {
    a: ["href", "target", "rel"],
    img: ["src", "alt", "width", "height", "loading", "decoding"],
    ol: ["start"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["http", "https"] },
  allowProtocolRelative: false,
  // Drop images whose src isn't an absolute http(s) URL (e.g. relative or empty).
  exclusiveFilter: (frame) => frame.tag === "img" && !/^https?:\/\//i.test(frame.attribs.src ?? ""),
  transformTags: {
    // The page title is the only h1.
    h1: "h2",
    a: (tagName, attribs) => {
      const href = attribs.href ?? "";
      const out: sanitizeHtml.Attributes = { href };
      if (/^https?:\/\//i.test(href)) {
        out.target = "_blank";
        out.rel = "noopener noreferrer";
      }
      return { tagName, attribs: out };
    },
    img: (tagName, attribs) => ({
      tagName,
      attribs: { ...attribs, loading: "lazy", decoding: "async", alt: attribs.alt ?? "" },
    }),
  },
};

export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, options);
}

/** Plain text from HTML (for reading time and fallbacks). */
export function htmlToText(html: string): string {
  // Space before each tag so "word</p><p>word" doesn't become "wordword".
  return sanitizeHtml(html.replace(/</g, " <"), { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, " ")
    .trim();
}

/** Minutes to read at ~220 words per minute, minimum 1. */
export function readingTimeMinutes(html: string | null | undefined): number {
  if (!html) return 1;
  const words = htmlToText(html).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
