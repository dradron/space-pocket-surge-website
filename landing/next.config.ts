import type { NextConfig } from "next";
import { isProductionDeploy, resolveGameApiUrl } from "./src/enum/GameApiEnum";

// Fails the build if a production deploy points the league board at the wrong
// game server, and says which server this build reads from.
const gameApiUrl = resolveGameApiUrl(process.env);
console.log(`[league] game server: ${gameApiUrl}${isProductionDeploy(process.env) ? " (production deploy)" : ""}`);

const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      // Security headers on all routes (same set as Sinag).
      // CSP intentionally omitted, as in Sinag: add it in a dedicated hardening pass.
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // HSTS 2 years. Drop `includeSubDomains` if any subdomain is HTTP-only.
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          // Only features every current browser knows: Chrome logs a console warning for
          // retired ones (interest-cohort / FLoC, browsing-topics). The site loads no ad or tracking code.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // HTML pages always revalidate so deploys show up at once. Excludes Next's
      // static chunks, optimized images, the manifest, icons and the static art.
      {
        source:
          "/((?!_next/static|_next/image|favicon.ico|manifest.json|icon|apple-icon|opengraph-image|twitter-image|images/|icons/).*)",
        headers: [{ key: "Cache-Control", value: "no-cache, must-revalidate" }],
      },
      // Game art never changes under the same name.
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      // File-based metadata images: PNGs, not pages, so keep them out of the search
      // index. Exact files only: "/icon(.*)" would also match /icons/icon-512.png,
      // the Organization logo Google needs. Not in robots.txt (see robots.ts).
      ...["/opengraph-image.png", "/twitter-image.png", "/icon.png", "/apple-icon.png"].map(
        (source) => ({ source, headers: noindex })
      ),
    ];
  },
};

export default nextConfig;
