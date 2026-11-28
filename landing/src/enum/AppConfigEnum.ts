// Env-driven site config (same pattern as Sinag). Defaults match content/site.json → app,
// so the site builds without a .env.local. No secrets: every value is public.
export const AppConfigEnum = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:2100",
  appName: process.env.NEXT_PUBLIC_APP_NAME || "Space Pocket: Surge",
  appShortName: "Surge",
  appSlogan: process.env.NEXT_PUBLIC_APP_SLOGAN || "One finger. Endless space. Pure action.",
  developerName: "Dradron Studios",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@dradron.com",
  playStoreUrl:
    process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
    "https://play.google.com/store/apps/details?id=com.dradronstudios.spacepocketsurge",
  packageId: "com.dradronstudios.spacepocketsurge",
  // Google Search Console HTML-tag verification. Empty → no meta tag.
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  // Adds `offers` (price 0) to the MobileApplication JSON-LD only when confirmed.
  isFree: process.env.NEXT_PUBLIC_IS_FREE === "true",
  themeColor: "#0D0A2C",
  // Play Store CTA look: "badge" = Google's official badge, "gold" = the design's gold button.
  playButtonVariant: (process.env.NEXT_PUBLIC_PLAY_BUTTON === "gold" ? "gold" : "badge") as "badge" | "gold",
};
