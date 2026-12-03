import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL)
  : null;

const isLocalSupabase =
  supabaseUrl !== null && ["127.0.0.1", "localhost"].includes(supabaseUrl.hostname);

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Off on purpose: with it on, unknown dynamic slugs (e.g. /services/nope) stream a
  // 404 page with HTTP 200. Off keeps real 404 status codes for SEO.
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Only for local Supabase (127.0.0.1). Hosted Supabase keeps Next's SSRF protection on.
    dangerouslyAllowLocalIP: isLocalSupabase,
    remotePatterns: [
      // Stock photography for marketing sections (see content/images.ts)
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" },
      // Supabase Storage (hosted projects)
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
      // Whatever NEXT_PUBLIC_SUPABASE_URL points at (covers local 127.0.0.1:54321)
      ...(supabaseUrl
        ? [
            {
              protocol: supabaseUrl.protocol.replace(":", "") as "http" | "https",
              hostname: supabaseUrl.hostname,
              port: supabaseUrl.port,
              pathname: "/storage/v1/object/public/**",
            },
          ]
        : []),
    ],
  },
  async redirects() {
    return [
      { source: "/services/manned-guarding", destination: "/services/unarmed-security-guards", permanent: true },
      { source: "/services/armed-escort", destination: "/services/armed-security-guards", permanent: true },
      { source: "/services/executive-protection", destination: "/services/personal-protection", permanent: true },
      { source: "/services/event-security", destination: "/industries/special-events", permanent: true },
      { source: "/services/cctv-installation-monitoring", destination: "/services", permanent: true },
      { source: "/services/k9-units", destination: "/services", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          // HTTPS is enforced by Vercel; this tells browsers to remember it.
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  experimental: {
    serverActions: {
      // Admin image uploads go straight to Storage, so actions stay small.
      bodySizeLimit: "2mb",
    },
  },
};

export default nextConfig;
