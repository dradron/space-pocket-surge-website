// Env-driven site config (same pattern as Sinag). Defaults match content/site.json → app,
// so the site builds without a .env.local. No secrets: every value is public.
export const AppConfigEnum = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:2100",
  appName: process.env.NEXT_PUBLIC_APP_NAME || "Space Pocket: Surge",
  appShortName: "Surge",
  appSlogan: process.env.NEXT_PUBLIC_APP_SLOGAN || "One finger. Endless space. Pure action.",
  developerName: "Dradron Studios",
  /** The studio's own website (Organization url in the JSON-LD). */
  developerUrl: "https://www.dradron.com",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@dradron.com",
  playStoreUrl:
    process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
    "https://play.google.com/store/apps/details?id=com.dradronstudios.spacepocketsurge",
  packageId: "com.dradronstudios.spacepocketsurge",
  // Google Search Console HTML-tag verification. Empty → no meta tag.
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  // Adds `offers` (price 0) to the game JSON-LD. Free to download (optional
  // rewarded ads + Ad-Free subscription: game repo docs/guides/ADS.md, IAP_PLAN.md).
  // NEXT_PUBLIC_IS_FREE=false turns it off.
  isFree: process.env.NEXT_PUBLIC_IS_FREE !== "false",
  themeColor: "#0D0A2C",
  // Play Store CTA look: "badge" = Google's official badge, "gold" = the design's gold button.
  playButtonVariant: (process.env.NEXT_PUBLIC_PLAY_BUTTON === "gold" ? "gold" : "badge") as "badge" | "gold",
};
