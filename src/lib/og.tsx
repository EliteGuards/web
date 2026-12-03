import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@content/site";

const logoSrc = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/logo.png")).toString("base64")}`;

export const OG_SIZE = { width: 1200, height: 630 };

/** Branded 1200x630 social card. Uses the built-in font (no network fetch at build). */
export function renderOgImage({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0e1e36 0%, #182b48 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
          <img src={logoSrc} width={96} height={96} alt="" />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: 2 }}>
            ELITE<span style={{ color: "#f26b1d", marginLeft: 12 }}>GUARDS</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {eyebrow && (
            <div style={{ display: "flex", fontSize: 28, color: "#f26b1d", letterSpacing: 4, textTransform: "uppercase" }}>
              {eyebrow}
            </div>
          )}
          <div style={{ display: "flex", fontSize: title.length > 60 ? 56 : 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>
            {title}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#a9bcd0" }}>
          <span>{site.tagline}</span>
          <span>{site.contact.phone}</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
