import { getFeatureTile } from "@/content/site";
import { TileShell } from "../../TileShell";
import { TileText } from "../../TileText";

// visual: "7-day strip: days 1-3 ticked, day 7 gold with a star"
const DAYS = 7;
const TICKED = 3;

export function RewardsTile() {
  const tile = getFeatureTile("rewards");
  return (
    <TileShell tile={tile}>
      <TileText tile={tile} />
      <div aria-hidden="true" className="mt-auto flex gap-1.5">
        {Array.from({ length: DAYS }, (_, i) => {
          const day = i + 1;
          const last = day === DAYS;
          return (
            <div
              key={day}
              className="flex aspect-[3/4] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl border-2"
              style={
                last
                  ? { background: "#FFC23D", borderColor: "#FFE7A3", color: "#17123F" }
                  : { background: "#2E2380", borderColor: "rgba(255,255,255,.12)", color: "#B9AEF0" }
              }
            >
              <span className="text-[clamp(9px,1vw,11px)] font-extrabold tracking-[.08em] whitespace-nowrap">DAY {day}</span>
              {last ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                </svg>
              ) : day <= TICKED ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3FE0B8" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
              ) : (
                <span className="size-1.5 rounded-full bg-mint" />
              )}
            </div>
          );
        })}
      </div>
    </TileShell>
  );
}
