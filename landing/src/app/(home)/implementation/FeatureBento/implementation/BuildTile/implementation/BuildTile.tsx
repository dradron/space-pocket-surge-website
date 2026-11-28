import Image from "next/image";
import { getFeatureTile } from "@/content/site";
import { TileShell } from "../../TileShell";
import { TileText } from "../../TileText";

// The game's draft-card rarity styling (screens/hud/upgrade_draft.gd → RARITY):
// Common = pale indigo, Rare = cyan, Epic = soft pink.
const RARITY = {
  common: { label: "COMMON", border: "#C8B8FF", chip: "#D4CCFF", glow: "transparent" },
  rare: { label: "RARE", border: "#7CF7FF", chip: "#7CF7FF", glow: "rgba(124,247,255,.28)" },
  epic: { label: "EPIC", border: "#FF8FC4", chip: "#FFB3DA", glow: "rgba(255,143,196,.32)" },
} as const;

// Card positions: left, front, right (front card on top).
const SLOTS = [
  { left: "4%", top: 22, z: 1 },
  { left: "calc(50% - 75px)", top: 4, z: 3 },
  { left: "calc(96% - 150px)", top: 22, z: 2 },
];

// Each card floats at its own pace so the hand never moves in lockstep.
const FLOAT = [
  { duration: 4.6, delay: -1.2 },
  { duration: 5.2, delay: 0 },
  { duration: 4.2, delay: -2.4 },
];

export function BuildTile() {
  const tile = getFeatureTile("build");
  const cards = tile.cards ?? [];
  return (
    <TileShell tile={tile}>
      {/* flex-1 + stretch: the tile is as tall as its row (the Missions tile beside it),
          so both columns fill that height instead of leaving a gap at the bottom. */}
      <div className="flex flex-1 flex-wrap items-stretch gap-6">
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3.5">
          <span className="self-start rounded-lg bg-gold px-3 py-1.5 font-display text-[13px] font-bold tracking-[.12em] text-surface">
            {tile.tag}
          </span>
          <TileText tile={tile} />

          {/* YOUR BUILD strip, as in the game's level-up screen (draft_cards.gd → fill_build). */}
          {tile.build && (
            <div className="mt-auto rounded-[20px] border-2 border-[rgba(200,184,255,.22)] bg-[rgba(13,10,44,.55)] px-3.5 pt-2.5 pb-3">
              <p className="m-0 mb-2 text-[11px] font-extrabold tracking-[.18em] text-text-subtle">{tile.build.label}</p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {tile.build.items.map((b) => (
                  <li
                    key={b.id}
                    className="flex items-center gap-1.5 rounded-full border-2 border-[rgba(200,184,255,.25)] bg-white/[.07] py-0.5 pr-3 pl-0.5"
                  >
                    <Image src={b.image} alt="" width={96} height={96} sizes="28px" className="size-7" />
                    <span className="text-[13px] font-bold text-white">{b.name}</span>
                    <span className="text-[13px] font-extrabold text-cyan">
                      <span className="sr-only">level </span>
                      {b.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div aria-hidden="true" className="relative min-h-[240px] min-w-0 flex-[1_1_320px]">
          {/* The fan is 240 px tall, centred in whatever height the column gets. */}
          <div className="absolute inset-x-0 top-1/2 h-[240px] -translate-y-1/2">
          {cards.map((c, i) => {
            const r = RARITY[c.rarity];
            return (
              <div
                key={c.id}
                className="sps-card-float absolute box-border flex h-[206px] w-[150px] flex-col items-center gap-2 rounded-[18px] border-[3px] bg-[#241C54] px-2.5 pt-3 pb-3"
                style={{
                  left: SLOTS[i]?.left,
                  top: SLOTS[i]?.top,
                  zIndex: SLOTS[i]?.z,
                  // The float keyframes keep this fan angle (--r) while they move the card.
                  ["--r" as string]: `${c.rotate}deg`,
                  transform: `rotate(${c.rotate}deg)`,
                  animationDuration: `${FLOAT[i % FLOAT.length].duration}s`,
                  animationDelay: `${FLOAT[i % FLOAT.length].delay}s`,
                  borderColor: r.border,
                  boxShadow: `0 0 26px ${r.glow}, 0 18px 36px rgba(0,0,0,.45)`,
                }}
              >
                <Image src={c.image} alt="" width={288} height={288} sizes="104px" className="size-[104px] rounded-[18px]" />
                <span className="text-center font-display text-[17px] leading-[1.05] font-bold text-white uppercase">
                  {c.name}
                </span>
                <span
                  className="mt-auto rounded-full px-2.5 py-0.5 text-[11px] font-extrabold tracking-[.14em]"
                  style={{ color: r.chip, background: `${r.border}29` }}
                >
                  {r.label}
                </span>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </TileShell>
  );
}
