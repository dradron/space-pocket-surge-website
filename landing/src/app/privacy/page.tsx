import type { Metadata } from "next";
import { AppConfigEnum, PagesEnum } from "@/enum";
import { Privacy } from "./implementation/Privacy";

const url = `${AppConfigEnum.appUrl}${PagesEnum.privacy}`;
const description = `How ${AppConfigEnum.appName} handles your data: what the game collects, why, and the choices you have.`;

const ogImage = {
  url: `${AppConfigEnum.appUrl}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: "Space Pocket: Surge, a one-finger space shooter for Android: 9 ships, 6 bosses, endless action",
};

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    title: `Privacy Policy | ${AppConfigEnum.appName}`,
    description,
    url,
    siteName: AppConfigEnum.appName,
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy | ${AppConfigEnum.appName}`,
    description,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
  },
};

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: AppConfigEnum.appUrl },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: url },
  ],
};

export default function PrivacyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <Privacy />
    </>
  );
}
