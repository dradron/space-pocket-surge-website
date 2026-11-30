import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";

import { AppConfigEnum } from "@/enum";
import { site } from "@/content/site";

const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

// Visitors must be able to zoom: no maximumScale / userScalable here.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: AppConfigEnum.themeColor,
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(AppConfigEnum.appUrl),
  manifest: "/manifest.json",
  title: {
    default: AppConfigEnum.appName,
    template: `%s | ${AppConfigEnum.appName}`,
  },
  description: site.app.description,
  applicationName: AppConfigEnum.appName,
  authors: [{ name: AppConfigEnum.developerName }],
  creator: AppConfigEnum.developerName,
  publisher: AppConfigEnum.developerName,
  keywords: site.app.keywords,
  openGraph: {
    type: "website",
    siteName: AppConfigEnum.appName,
    locale: "en_US",
    url: AppConfigEnum.appUrl,
    title: AppConfigEnum.appName,
    description: site.app.description,
  },
  twitter: {
    card: "summary_large_image",
    title: AppConfigEnum.appName,
    description: site.app.description,
  },
  // Favicon + apple-touch-icon + OG/Twitter images come from the file-based
  // metadata convention (src/app/favicon.ico, icon.png, apple-icon.png,
  // opengraph-image.png, twitter-image.png). No explicit `icons:` entry.
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: AppConfigEnum.appShortName,
  },
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Google Search Console HTML-tag verification, from NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.
  ...(AppConfigEnum.googleSiteVerification
    ? { verification: { google: AppConfigEnum.googleSiteVerification } }
    : {}),
};

// site.json lists language names; schema.org wants BCP 47 codes.
const LANGUAGE_CODES: Record<string, string> = {
  English: "en",
  Deutsch: "de",
  Español: "es",
  Français: "fr",
  "Bahasa Indonesia": "id",
  "Português (Brasil)": "pt-BR",
};

const appUrl = AppConfigEnum.appUrl;
const abs = (path: string) => `${appUrl}${path}`;
// One node per thing, linked by @id, so Google reads one studio, one site and one game.
const ORG_ID = `${appUrl}/#organization`;
const SITE_ID = `${appUrl}/#website`;
const GAME_ID = `${appUrl}/#game`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: AppConfigEnum.developerName,
      // The name dradron.com's own JSON-LD uses for the same studio.
      alternateName: "Dradron",
      // The studio's own site; this website is one of its products.
      url: AppConfigEnum.developerUrl,
      email: AppConfigEnum.contactEmail,
      logo: { "@type": "ImageObject", url: abs("/icons/icon-512.png"), width: 512, height: 512 },
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      name: AppConfigEnum.appName,
      alternateName: site.app.shortName,
      url: appUrl,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
      about: { "@id": GAME_ID },
    },
    {
      // Both: MobileApplication for the Play listing (app rich results), VideoGame
      // for what it is (genre, platform, single player).
      "@type": ["MobileApplication", "VideoGame"],
      "@id": GAME_ID,
      name: AppConfigEnum.appName,
      alternateName: site.app.shortName,
      description: site.app.description,
      url: appUrl,
      sameAs: [AppConfigEnum.playStoreUrl],
      installUrl: AppConfigEnum.playStoreUrl,
      downloadUrl: AppConfigEnum.playStoreUrl,
      operatingSystem: "ANDROID",
      applicationCategory: "GameApplication",
      applicationSubCategory: "Arcade",
      gamePlatform: "Android",
      genre: ["Shoot 'em up", "Arcade", "Action"],
      playMode: "SinglePlayer",
      keywords: site.app.keywords.join(", "),
      image: abs("/opengraph-image.png"),
      screenshot: site.screens.items.map((s) => ({ "@type": "ImageObject", url: abs(s.image), caption: s.alt })),
      inLanguage: site.app.languages.map((l) => LANGUAGE_CODES[l] ?? l),
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      ...(AppConfigEnum.isFree
        ? { offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock", url: AppConfigEnum.playStoreUrl } }
        : {}),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        // `overflow-x-clip` (not `hidden`) stops decorative elements from
        // causing horizontal page scroll without creating a scroll container,
        // so `position: sticky` in the screenshot rail keeps working.
        className={`${fredoka.variable} ${nunito.variable} font-sans antialiased bg-bg text-text overflow-x-clip`}
      >
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
