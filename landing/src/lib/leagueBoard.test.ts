import { describe, it, expect } from "vitest";
import { formatTimeLeft, parseBoard, shipFromDesign, tierLabel } from "./leagueBoard";

const sample = {
  country: null,
  total: 42,
  entries: [
    { rank: 1, name: "Pilot 9419", pid: "4e53", country: "PH", score: 1374057, tier: "zenith", division: 0, crown: 1, ship_design: "hull=dart&wing=x", rank_yesterday: 3, me: false },
    { rank: 2, name: "Astro Rae", pid: "a300", country: null, score: 415084, tier: "quasar", division: 2, crown: 0, me: false },
    { rank: 3, name: 42, score: 1 },
    { rank: 4, name: "Bad Tier", country: "ph", score: 10, tier: "boss", division: 9, crown: 7 },
  ],
  next_cursor: null,
  me: null,
  resets_at: 1_700_000_000_000,
  now: 1_699_990_000_000,
};

describe("parseBoard", () => {
  it("keeps only what the site shows and drops ids and designs", () => {
    const b = parseBoard(sample, 10)!;
    expect(b.total).toBe(42);
    expect(b.resetsAt).toBe(1_700_000_000_000);
    expect(b.entries[0]).toEqual({
      rank: 1, name: "Pilot 9419", country: "PH", score: 1374057, tier: "zenith", division: 0, crown: 1,
      ship: "cometdart", rankYesterday: 3,
    });
    expect(JSON.stringify(b)).not.toContain("pid");
    expect(JSON.stringify(b)).not.toContain("hull=");
    expect(JSON.stringify(b)).not.toContain("wing=");
  });

  it("skips malformed rows and cleans bad fields", () => {
    const b = parseBoard(sample, 10)!;
    expect(b.entries.map((e) => e.name)).toEqual(["Pilot 9419", "Astro Rae", "Bad Tier"]);
    expect(b.entries[2]).toMatchObject({ country: null, tier: "", division: 0, crown: 0 });
  });

  it("respects the limit", () => {
    expect(parseBoard(sample, 1)!.entries).toHaveLength(1);
  });

  it("rejects a wrong shape", () => {
    expect(parseBoard(null, 10)).toBeNull();
    expect(parseBoard({ error: { code: "rate_limited" } }, 10)).toBeNull();
  });
});

describe("shipFromDesign", () => {
  it("maps game hulls to site ships", () => {
    expect(shipFromDesign("hull=owl&wing=owl")).toBe("nightowl");
    expect(shipFromDesign("engine=x&hull=champion_solar")).toBe("suncorona");
    expect(shipFromDesign("hull=unknown")).toBe("starling");
    expect(shipFromDesign(undefined)).toBe("starling");
  });
});

describe("formatters", () => {
  it("formats time left", () => {
    expect(formatTimeLeft((3 * 24 + 14) * 3600_000 + 5 * 60_000)).toBe("3d 14h");
    expect(formatTimeLeft(5 * 3600_000 + 20 * 60_000)).toBe("5h 20m");
    expect(formatTimeLeft(-1)).toBe("0m");
  });

  it("labels tiers", () => {
    expect(tierLabel("quasar", 2)).toBe("Quasar II");
    expect(tierLabel("zenith", 0)).toBe("Zenith");
    expect(tierLabel("", 0)).toBe("");
  });
});
