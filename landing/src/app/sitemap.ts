import type { MetadataRoute } from "next";
import { AppConfigEnum, PagesEnum } from "@/enum";
import { POLICY_UPDATED } from "@/content/privacy";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = AppConfigEnum.appUrl;
  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    {
      url: `${baseUrl}${PagesEnum.privacy}`,
      lastModified: new Date(POLICY_UPDATED),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
