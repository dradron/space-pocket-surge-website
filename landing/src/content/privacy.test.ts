import { describe, it, expect } from "vitest";
import { POLICY_UPDATED, PRIVACY_HTML } from "./privacy";

// The policy must stay word for word with the game's live policy. These are its
// 11 section headings; if one disappears the page no longer matches.
const HEADINGS = [
  "Information we collect",
  "How we use it",
  "Ads (Google AdMob)",
  "Analytics and crash reports (Google Firebase)",
  "Where it is stored",
  "How long we keep it",
  "Your choices and rights",
  "Children",
  "Security",
  "Changes",
  "Contact",
];

describe("PRIVACY_HTML", () => {
  it("contains every <h2> heading of the policy", () => {
    for (const h of HEADINGS) {
      expect(PRIVACY_HTML).toContain(`<h2>${h}</h2>`);
    }
  });

  it("has exactly 11 <h2> headings", () => {
    expect(PRIVACY_HTML.match(/<h2>/g)).toHaveLength(HEADINGS.length);
  });

  it("names the developer and the contact email", () => {
    expect(PRIVACY_HTML).toContain("Dradron Studios");
    expect(PRIVACY_HTML).toContain('href="mailto:support@dradron.com"');
  });

  it("has a parseable last-updated date", () => {
    expect(Number.isNaN(new Date(POLICY_UPDATED).getTime())).toBe(false);
  });
});
