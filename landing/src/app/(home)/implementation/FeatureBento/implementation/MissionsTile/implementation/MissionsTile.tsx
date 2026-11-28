import { getFeatureTile } from "@/content/site";
import { TileShell } from "../../TileShell";
import { TileText } from "../../TileText";

const STAR = "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z";

export function MissionsTile() {
  const tile = getFeatureTile("missions");
  // visual: "huge white '48' and three gold stars"
  const big = tile.visual?.match(/'(\d+)'/)?.[1] ?? "";
  return (
    <TileShell tile={tile}>
      <span
        aria-hidden="true"
        className="font-display text-[clamp(96px,11vw,150px)] leading-[.8] font-bold text-white [text-shadow:0_6px_0_rgba(120,20,80,.35)]"
      >
        {big}
      </span>
      <span aria-hidden="true" className="flex gap-1.5 text-gold-light [filter:drop-shadow(0_3px_0_rgba(120,20,80,.35))]">
        {[0, 1, 2].map((i) => (
          <svg key={i} width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
            <path d={STAR} />
          </svg>
        ))}
      </span>
      <TileText tile={tile} />
    </TileShell>
  );
}
