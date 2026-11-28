import { HeroSection } from "./HeroSection";
import { FeatureMarquee } from "./FeatureMarquee";
import { ShipShowcase } from "./ShipShowcase";
import { ScreenshotRail } from "./ScreenshotRail";
import { BossRoster } from "./BossRoster";
import { FeatureBento } from "./FeatureBento";
import { LeagueBoard } from "./LeagueBoard";
import { LaunchCTA } from "./LaunchCTA";

export function HomeContent() {
  return (
    <main id="main" className="flex-1">
      <HeroSection />
      <FeatureMarquee />
      <ShipShowcase />
      <ScreenshotRail />
      <BossRoster />
      <FeatureBento />
      <LeagueBoard />
      <LaunchCTA />
    </main>
  );
}
