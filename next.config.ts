import type { NextConfig } from "next";

// shortcut: no script-src policy, Next's inline scripts would need per-request nonces; add one if third-party scripts ever arrive.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

// Addresses the previous site used, so old links and search results still land somewhere useful.
const OLD_URLS: Record<string, string> = {
  "/service": "/en/services",
  "/gallery": "/en/media",
  "/gallery/:path*": "/en/media",
  "/blog": "/en/writing",
  "/blog/:path*": "/en/writing",
  "/portfolio": "/en",
  "/element": "/en",
  "/blogDetails": "/en",
  "/index/portfolioDetails": "/en",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  images: {
    // YouTube thumbnails for the click-to-play video facade
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**", search: "" }],
  },
  partialPrefetching: true,
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Bing reads the language from this header more than from hreflang
      { source: "/en/:path*", headers: [{ key: "Content-Language", value: "en-IN" }] },
      { source: "/hi/:path*", headers: [{ key: "Content-Language", value: "hi-IN" }] },
    ];
  },
  async redirects() {
    return Object.entries(OLD_URLS).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
