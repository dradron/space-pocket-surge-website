import type { MetadataRoute } from "next";
import { AppConfigEnum, PagesEnum } from "@/enum";
import { POLICY_UPDATED } from "@/content/privacy";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = AppConfigEnum.appUrl;
  // Image sitemap: the game's screenshots, ships and bosses, so they can show up
  // in Google Images and link back here.
  const images = [
    "/images/feature_graphic.webp",
    ...site.screens.items.map((s) => s.image),
    ...site.ships.items.map((s) => s.image),
    ...site.bosses.items.map((b) => b.image),
  ].map((path) => `${baseUrl}${path}`);
  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0, images },
    {
      url: `${baseUrl}${PagesEnum.privacy}`,
      lastModified: new Date(POLICY_UPDATED),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
