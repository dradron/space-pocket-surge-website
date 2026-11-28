// Typed export of content/site.json — every text, number and colour on the site comes from here.
// Edit site.json, not this file.
import data from "./site.json";

export interface Booster {
  leftPct: number;
  topPct: number;
  widthPct: number;
}

export interface Ship {
  id: string;
  name: string;
  color: string;
  special: string;
  description: string;
  image: string;
  width: number;
  height: number;
  boosters: Booster[];
}

export interface Screenshot {
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface Boss {
  name: string;
  image: string;
  color: string;
  width: number;
  height: number;
}

export interface FeatureTile {
  id: "build" | "missions" | "league" | "hangar" | "rewards" | "devices";
  span: number;
  bg: string;
  border: string;
  tag?: string;
  title: string;
  titleColor?: string;
  body: string;
  bodyColor?: string;
  visual?: string;
  ranks?: { name: string; color: string }[];
  cards?: UpgradeCard[];
  build?: { label: string; items: { id: string; name: string; image: string; level: number }[] };
  chips?: string[];
}

export interface UpgradeCard {
  id: string;
  name: string;
  rarity: "common" | "rare" | "epic";
  image: string;
  rotate: number;
}

export interface FormationSlot {
  id: string;
  x: number;
  y: number;
  w: number;
}

type Raw = typeof data;

export type SiteContent = Omit<Raw, "ships" | "screens" | "bosses" | "features" | "launch"> & {
  ships: Omit<Raw["ships"], "items"> & { items: Ship[] };
  screens: Omit<Raw["screens"], "items"> & { items: Screenshot[] };
  bosses: Omit<Raw["bosses"], "items"> & { items: Boss[] };
  features: Omit<Raw["features"], "tiles"> & { tiles: FeatureTile[] };
  launch: Omit<Raw["launch"], "formation"> & { formation: FormationSlot[] };
};

// JSON imports widen string unions (tile ids), so narrow once here.
export const site = data as unknown as SiteContent;

const shipsById = new Map(site.ships.items.map((s) => [s.id, s]));

export function getShip(id: string): Ship {
  const ship = shipsById.get(id);
  if (!ship) throw new Error(`Unknown ship id: ${id}`);
  return ship;
}

export function getFeatureTile(id: FeatureTile["id"]): FeatureTile {
  const tile = site.features.tiles.find((t) => t.id === id);
  if (!tile) throw new Error(`Unknown feature tile: ${id}`);
  return tile;
}

export interface HeroShipPlacement {
  ship: Ship;
  style: { left?: string; right?: string; top?: string; bottom?: string; width?: string; opacity?: number };
  front: boolean;
}

/**
 * site.json → hero.ships[].pos is written for people ("right 2%, top 0, width 34%,
 * 90% opacity"). Parse it into CSS so the values stay in one place.
 */
export function parseHeroPos(pos: string): HeroShipPlacement["style"] {
  const style: HeroShipPlacement["style"] = {};
  for (const raw of pos.split(",")) {
    const part = raw.trim();
    const side = part.match(/^(left|right|top|bottom|width)\s+([\d.]+%?)/);
    if (side) {
      const value = side[2] === "0" ? "0" : side[2];
      style[side[1] as "left" | "right" | "top" | "bottom" | "width"] = value;
      continue;
    }
    const opacity = part.match(/^([\d.]+)%\s+opacity/);
    if (opacity) style.opacity = Number(opacity[1]) / 100;
  }
  return style;
}

export const heroShips: HeroShipPlacement[] = site.hero.ships.map((h) => ({
  ship: getShip(h.id),
  style: parseHeroPos(h.pos),
  front: /front/.test(h.pos),
}));
