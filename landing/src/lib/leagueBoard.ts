// Types and parsing for the game server's public leaderboard (GET /v1/leaderboard).
// Kept free of server-only imports so it can be unit tested.

export type LeagueScope = "week" | "all";

export interface LeagueEntry {
  rank: number;
  name: string;
  /** ISO 3166 alpha-2 code, or null when the pilot shares no country. */
  country: string | null;
  score: number;
  /** stardust | meteor | comet | nebula | pulsar | quasar | zenith, or "" (no tier). */
  tier: string;
  /** 1–3 inside a tier (I is highest), 0 = none (Zenith). */
  division: number;
  /** Last week's podium place (1–3), 0 = none. */
  crown: number;
  /** The site ship id of the pilot's hull (site.json → ships.items[].id). */
  ship: string;
  /** Worldwide rank yesterday, 0 = unknown (for the trend arrow). */
  rankYesterday: number;
}

export interface LeagueBoard {
  total: number;
  entries: LeagueEntry[];
  /** Weekly board only: when the Weekly Cup resets (ms since epoch). */
  resetsAt: number | null;
  /** The server's clock when it answered (ms). */
  now: number;
}

const TIER_IDS = new Set(["stardust", "meteor", "comet", "nebula", "pulsar", "quasar", "zenith"]);

// Game hull ids (data/ship/catalog.json) → website ship ids. Champion hulls share the base ship.
const HULLS: Record<string, string> = {
  starling: "starling",
  dart: "cometdart",
  feather: "sweetfeather",
  thunder: "thunderpuff",
  glider: "mintglider",
  owl: "nightowl",
  solar: "suncorona",
  stellar: "crescentmoon",
  aurora: "starfall",
};

/** "hull=dart&wing=…" → "cometdart". Unknown or missing → the default Starling. */
export function shipFromDesign(design: unknown): string {
  if (typeof design !== "string") return "starling";
  const hull = design.match(/(?:^|&)hull=([a-z_]+)/)?.[1]?.replace(/^champion_/, "") ?? "";
  return HULLS[hull] ?? "starling";
}

const num = (v: unknown, fallback = 0) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);

/**
 * Validates the server's answer and keeps only what the website shows. Player
 * ids, the full ship designs (only the hull is kept) and the "me" flag are dropped. Returns null if the shape
 * is wrong.
 */
export function parseBoard(raw: unknown, limit: number): LeagueBoard | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.entries)) return null;

  const entries: LeagueEntry[] = [];
  for (const item of r.entries.slice(0, limit)) {
    if (!item || typeof item !== "object") continue;
    const e = item as Record<string, unknown>;
    if (typeof e.name !== "string" || typeof e.rank !== "number" || typeof e.score !== "number") continue;
    const country = typeof e.country === "string" && /^[A-Z]{2}$/.test(e.country) ? e.country : null;
    const tier = typeof e.tier === "string" && TIER_IDS.has(e.tier) ? e.tier : "";
    const division = num(e.division);
    const crown = num(e.crown);
    entries.push({
      rank: Math.max(1, Math.floor(e.rank)),
      name: e.name.slice(0, 24),
      country,
      score: Math.max(0, Math.floor(e.score)),
      tier,
      division: division >= 1 && division <= 3 ? division : 0,
      crown: crown >= 1 && crown <= 3 ? crown : 0,
      ship: shipFromDesign(e.ship_design),
      rankYesterday: Math.max(0, Math.floor(num(e.rank_yesterday))),
    });
  }

  return {
    total: num(r.total, entries.length),
    entries,
    resetsAt: typeof r.resets_at === "number" ? r.resets_at : null,
    now: num(r.now, Date.now()),
  };
}

/** "3d 14h", "5h 20m", "12m". */
export function formatTimeLeft(ms: number): string {
  const m = Math.max(0, Math.floor(ms / 60000));
  const d = Math.floor(m / 1440);
  const h = Math.floor((m % 1440) / 60);
  const min = m % 60;
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${min}m`;
  return `${min}m`;
}

const ROMAN = ["", "I", "II", "III"];

/** "Quasar II", "Zenith". */
export function tierLabel(tier: string, division: number): string {
  if (!tier) return "";
  const name = tier[0].toUpperCase() + tier.slice(1);
  return division ? `${name} ${ROMAN[division]}` : name;
}
