import type { MetadataRoute } from "next";
import { AppConfigEnum } from "@/enum";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Image routes (file-based metadata). They return PNGs, not pages:
        // keep crawlers off them. Scrapers still fetch them via og:image / <link rel="icon">.
        disallow: ["/opengraph-image", "/twitter-image", "/icon", "/apple-icon"],
      },
    ],
    sitemap: `${AppConfigEnum.appUrl}/sitemap.xml`,
  };
}
