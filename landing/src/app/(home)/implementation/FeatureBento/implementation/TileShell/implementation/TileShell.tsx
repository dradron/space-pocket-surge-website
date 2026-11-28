import type { ReactNode } from "react";
import type { FeatureTile } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Bento tile box in the game's button look: solid colour, 3 px border, hard
 * 0 8px 0 shadow, lifts 4 px on hover. Spans `tile.span` of 6 columns ≥ 820 px.
 */
export function TileShell({ tile, children, className }: { tile: FeatureTile; children: ReactNode; className?: string }) {
  return (
    <li
      className={cn(
        "sps-lift relative flex flex-col gap-3.5 overflow-hidden rounded-[28px] border-[3px] p-[clamp(20px,2.4vw,28px)] shadow-[0_8px_0_rgba(0,0,0,.35)] min-[820px]:[grid-column:span_var(--span)]",
        className
      )}
      style={{ background: tile.bg, borderColor: tile.border, ["--span" as string]: tile.span }}
    >
      {children}
    </li>
  );
}
