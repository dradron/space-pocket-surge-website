import { describe, it, expect } from "vitest";
import { heroShips, parseHeroPos, site } from "./site";

describe("parseHeroPos", () => {
  it("parses sides, width and opacity", () => {
    expect(parseHeroPos("left 4%, top 2%, width 22%, 90% opacity")).toEqual({
      left: "4%",
      top: "2%",
      width: "22%",
      opacity: 0.9,
    });
    expect(parseHeroPos("right 2%, top 0, width 34%")).toEqual({ right: "2%", top: "0", width: "34%" });
  });

  it("marks the front ship", () => {
    expect(heroShips.filter((h) => h.front).map((h) => h.ship.id)).toEqual(["starling"]);
  });
});

describe("booster flames", () => {
  // One flame per engine nozzle, measured from the 3D models. Never add or remove flames.
  const expected: Record<string, number> = {
    starling: 5,
    mintglider: 3,
    sweetfeather: 2,
    nightowl: 2,
    cometdart: 1,
    thunderpuff: 1,
    suncorona: 1,
    crescentmoon: 1,
    starfall: 1,
  };

  it("has the right flame count per ship", () => {
    for (const ship of site.ships.items) {
      expect(ship.boosters.length, ship.id).toBe(expected[ship.id]);
    }
  });
});

describe("launch formation", () => {
  it("places all 9 ships", () => {
    const ids = site.launch.formation.map((f) => f.id).sort();
    expect(ids).toEqual(site.ships.items.map((s) => s.id).sort());
  });
});
