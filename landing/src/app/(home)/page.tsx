import type { Metadata } from "next";
import { AppConfigEnum } from "@/enum";
import { site } from "@/content/site";
import { HomeContent } from "./implementation/HomeContent";

// The league board refreshes every 5 minutes (src/lib/leagueApi.ts → LEAGUE_REVALIDATE).
export const revalidate = 300;

// Explicit OG image object: points at src/app/opengraph-image.png. Some crawlers
// (Messenger, LinkedIn) want explicit width / height / alt to render the preview.
const ogImage = {
  url: `${AppConfigEnum.appUrl}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: "Space Pocket: Surge, a one-finger space shooter for Android: 9 ships, 6 bosses, endless action",
};

const title = `${AppConfigEnum.appName}: ${AppConfigEnum.appSlogan}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: site.app.description,
  alternates: { canonical: AppConfigEnum.appUrl },
  openGraph: {
    type: "website",
    title,
    description: site.app.description,
    url: AppConfigEnum.appUrl,
    siteName: AppConfigEnum.appName,
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.app.description,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
  },
};

export default function HomePage() {
  return <HomeContent />;
}
