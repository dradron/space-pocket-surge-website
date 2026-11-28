import { StaticPage } from "@/components/grouped-ui/StaticPage";
import { POLICY_UPDATED, PRIVACY_HTML } from "@/content/privacy";

/** The game's live privacy policy, word for word (src/content/privacy.ts). */
export function Privacy() {
  return <StaticPage title="Privacy Policy" lastUpdated={POLICY_UPDATED} content={PRIVACY_HTML} />;
}
