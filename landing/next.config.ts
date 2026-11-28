import type { NextConfig } from "next";
import { isProductionDeploy, resolveGameApiUrl } from "./src/enum/GameApiEnum";

// Fails the build if a production deploy points the league board at the wrong
// game server, and says which server this build reads from.
const gameApiUrl = resolveGameApiUrl(process.env);
console.log(`[league] game server: ${gameApiUrl}${isProductionDeploy(process.env) ? " (production deploy)" : ""}`);

// Canonical links, og:url, sitemap and JSON-LD are built from NEXT_PUBLIC_APP_URL.
// Unset it falls back to http://localhost:2100, so a production deploy must set
// it to the real https address.
if (isProductionDeploy(process.env)) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "";
  if (!/^https:\/\/[^/]+$/.test(appUrl)) {
    throw new Error(
      `NEXT_PUBLIC_APP_URL must be the site's https address with no trailing slash on a production deploy (got "${appUrl}").`
    );
  }
}

const isDev = process.env.NODE_ENV !== "production";

// Content-Security-Policy. Everything the site uses is first-party: next/font
// self-hosts the fonts, all images and scripts come from this origin.
// 'unsafe-inline' scripts: Next's inline RSC payload and the JSON-LD blocks. A
// nonce would avoid it, but nonces force every page to render per request
// (no static HTML, no CDN cache), which is what keeps the AWS bill small.
// Dev also needs eval (React Refresh) and a websocket (HMR).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "manifest-src 'self'",
  "media-src 'none'",
  "object-src 'none'",
  "worker-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];
const longCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];

const nextConfig: NextConfig = {
  // No "X-Powered-By: Next.js": don't advertise the stack.
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Optimized images stay cached 30 days, so each size is resized once,
    // not again every few hours (server compute on Amplify).
    minimumCacheTTL: 2592000,
  },
  async headers() {
    return [
      // Security headers on all routes.
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          // HSTS 2 years. Drop `includeSubDomains` if any subdomain is HTTP-only.
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          // Only features every current browser knows: Chrome logs a console warning for
          // retired ones (interest-cohort / FLoC, browsing-topics). The site loads no ad or tracking code.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // HTML pages and their RSC data (also what the league's router.refresh() reads).
      // s-maxage=300: the CDN (Amplify / CloudFront) answers visits for 5 minutes,
      // the ISR interval, without running the server. max-age=0 + must-revalidate:
      // the browser checks every time and never shows a stale copy. (Next's default
      // adds stale-while-revalidate, which browsers also apply: a refresh would then
      // show the old board and fire a second request in the background.)
      // Amplify clears the CDN cache on every deploy, so a release shows up at once.
      {
        source:
          "/((?!_next/static|_next/image|favicon.ico|manifest.json|icon.png|apple-icon.png|opengraph-image.png|twitter-image.png|robots.txt|sitemap.xml|images/|icons/).*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate, s-maxage=300" }],
      },

      // Game art and icons never change under the same name.
      { source: "/images/:path*", headers: longCache },
      { source: "/icons/:path*", headers: longCache },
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
