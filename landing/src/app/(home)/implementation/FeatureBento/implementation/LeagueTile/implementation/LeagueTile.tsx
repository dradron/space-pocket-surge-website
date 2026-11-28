import Image from "next/image";
import { ShipSprite } from "@/components/grouped-ui/ShipSprite";
import { getFeatureTile, getShip, site } from "@/content/site";
import { fetchLeagueBoard } from "@/lib/leagueApi";
import type { LeagueEntry } from "@/lib/leagueBoard";
import { TileShell } from "../../TileShell";
import { TileText } from "../../TileText";

const scoreFormat = new Intl.NumberFormat("en-US");

// The game's top-3 podium (data/league_top3.json): solar / stellar / aurora crowns
// and gold / lilac / mint glass name chips.
const PLACES = {
  1: {
    crown: "/images/league/crown_solar.webp",
    chip: { color: "#FFD45C", bg: "linear-gradient(180deg, rgba(255,212,92,.25), rgba(224,138,30,.18))", border: "rgba(255,230,140,.75)", glow: "rgba(255,212,92,.35)" },
    score: "#FFF3C4",
    star: "#FFE66D",
  },
  2: {
    crown: "/images/league/crown_stellar.webp",
    chip: { color: "#E4D8FF", bg: "linear-gradient(180deg, rgba(216,200,255,.24), rgba(169,139,255,.16))", border: "rgba(216,200,255,.7)", glow: "rgba(169,139,255,.35)" },
    score: "#E6E0FF",
    star: "#D8C8FF",
  },
  3: {
    crown: "/images/league/crown_aurora.webp",
    chip: { color: "#BFFFEE", bg: "linear-gradient(180deg, rgba(168,255,230,.22), rgba(63,224,184,.14))", border: "rgba(168,255,230,.7)", glow: "rgba(63,224,184,.3)" },
    score: "#E6E0FF",
    star: "#A8FFE6",
  },
} as const;

const STAR = "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z";

function PodiumName({ place, entry }: { place: 1 | 2 | 3; entry?: LeagueEntry }) {
  const p = PLACES[place];
  return (
    <div className="flex min-w-0 flex-col items-center gap-1">
      <span
        className="max-w-full truncate rounded-full border-[1.5px] px-3 py-0.5 font-display font-bold"
        style={{
          color: p.chip.color,
          background: p.chip.bg,
          borderColor: p.chip.border,
          boxShadow: `0 0 12px ${p.chip.glow}`,
          fontSize: place === 1 ? 17 : 14,
        }}
      >
        {entry?.name ?? `#${place}`}
      </span>
      {entry && (
        <span className="flex items-center gap-1 text-[13px] font-extrabold tabular-nums" style={{ color: p.score }}>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill={p.star}>
            <path d={STAR} />
          </svg>
          {scoreFormat.format(entry.score)}
        </span>
      )}
    </div>
  );
}

/**
 * "Climb the Surge League": this week's real top 3 on the game's podium, and the
 * seven tier emblems from Stardust to Zenith.
 */
export async function LeagueTile() {
  const tile = getFeatureTile("league");
  // Same request (and cache entry) as the League section further down.
  const board = await fetchLeagueBoard("week", site.league.limit);
  const top = (place: number) => board?.entries.find((e) => e.rank === place);
  const ship = getShip("starling");
  const ranks = tile.ranks ?? [];

  return (
    <TileShell tile={tile}>
      <TileText tile={tile} />

      {/* Podium: #2 left, #1 centre (raised, sun rays), #3 right. */}
      <div className="relative mt-1 h-[236px]">
        <div aria-hidden="true" className="pointer-events-none absolute top-[-40px] left-1/2 size-[320px] -translate-x-1/2 overflow-hidden rounded-full [mask-image:radial-gradient(circle,#000_25%,transparent_70%)]">
          <div className="sps-rays size-full" />
        </div>
        <div aria-hidden="true" className="sps-glow absolute top-[18px] left-1/2 size-[150px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,226,122,.55),rgba(255,177,61,.18)_45%,transparent_70%)]" />

        <ol className="relative m-0 grid h-full list-none grid-cols-3 items-end gap-2 p-0">
          {([2, 1, 3] as const).map((place) => {
            const entry = top(place);
            const first = place === 1;
            return (
              <li key={place} className={`flex min-w-0 flex-col items-center ${first ? "self-start" : "self-end"}`}>
                <span className="sr-only">Place {place}: </span>
                <Image
                  src={PLACES[place].crown}
                  alt=""
                  width={128}
                  height={128}
                  sizes={first ? "52px" : "36px"}
                  className={first ? "sps-crown relative z-10 -mb-2 size-[52px]" : "relative z-10 -mb-1 size-9"}
                />
                <ShipSprite
                  ship={ship}
                  sizes={first ? "110px" : "76px"}
                  className={first ? "sps-f1 mb-7 w-[min(110px,80%)]" : place === 2 ? "sps-f3 mb-7 w-[min(76px,70%)]" : "sps-f2 mb-7 w-[min(76px,70%)]"}
                />
                <PodiumName place={place} entry={entry} />
              </li>
            );
          })}
        </ol>
      </div>

      {/* Tier ladder: the game's emblems, rising from Stardust to Zenith. */}
      <ul aria-label="League tiers" className="m-0 mt-auto flex list-none items-end justify-between gap-1 p-0 pt-2">
        {ranks.map((r, i) => (
          <li key={r.name} className="flex min-w-0 flex-1 flex-col items-center gap-1" style={{ marginBottom: i * 5 }}>
            <Image
              src={`/images/league/tier_${r.name.toLowerCase()}.webp`}
              alt=""
              width={128}
              height={128}
              sizes="56px"
              className="h-auto w-full max-w-[56px]"
            />
            <span className="font-display text-[clamp(9px,1vw,11px)] font-bold tracking-[.06em] uppercase" style={{ color: r.color }}>
              {r.name}
            </span>
          </li>
        ))}
      </ul>
    </TileShell>
  );
}
