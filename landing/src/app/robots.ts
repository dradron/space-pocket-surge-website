import type { MetadataRoute } from "next";
import { AppConfigEnum } from "@/enum";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        // No Disallow for the share images / icons: X's crawler (Twitterbot) obeys
        // robots.txt and would drop the link-preview image, and Google must be able
        // to crawl the Organization logo (/icons/icon-512.png). They are kept out of
        // the search index with an X-Robots-Tag: noindex header (next.config.ts).
        allow: "/",
      },
    ],
    sitemap: `${AppConfigEnum.appUrl}/sitemap.xml`,
  };
}
