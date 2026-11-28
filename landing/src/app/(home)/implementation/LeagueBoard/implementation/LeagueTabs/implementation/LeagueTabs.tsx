"use client";

import Image from "next/image";
import { tierLabel, type LeagueBoard, type LeagueEntry, type LeagueScope } from "@/lib/leagueBoard";
import { cn } from "@/lib/utils";
import { useLeagueTabsHandler } from "./useLeagueTabsHandler";

export interface ShipThumb {
  image: string;
  width: number;
  height: number;
}

interface LeagueTabsProps {
  boards: Record<LeagueScope, LeagueBoard | null>;
  tabs: Record<LeagueScope, string>;
  /** tier id → colour (from the League tile's ranks). */
  rankColors: Record<string, string>;
  /** site ship id → render, for each pilot's hull. */
  ships: Record<string, ShipThumb>;
  emptyText: string;
  offlineText: string;
  refreshNote: string;
}

// The game's podium colours (data/league_top3.json): gold, lilac, mint.
const PODIUM: Record<number, { color: string; crown: string; tint: string }> = {
  1: { color: "#FFD45C", crown: "/images/league/crown_solar.webp", tint: "rgba(255,212,92,.20)" },
  2: { color: "#D8C8FF", crown: "/images/league/crown_stellar.webp", tint: "rgba(169,139,255,.18)" },
  3: { color: "#A8FFE6", crown: "/images/league/crown_aurora.webp", tint: "rgba(63,224,184,.16)" },
};

const STAR = "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z";
const scoreFormat = new Intl.NumberFormat("en-US");

function Trend({ e }: { e: LeagueEntry }) {
  if (!e.rankYesterday || e.rankYesterday === e.rank) return null;
  const up = e.rank < e.rankYesterday;
  const by = Math.abs(e.rankYesterday - e.rank);
  return (
    <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold" style={{ color: up ? "#3FE0B8" : "#FF7FB6" }}>
      <svg aria-hidden="true" width="9" height="9" viewBox="0 0 10 10" fill="currentColor">
        <path d={up ? "M5 1l4 6H1z" : "M5 9L1 3h8z"} />
      </svg>
      {by}
      <span className="sr-only">{up ? " places up since yesterday" : " places down since yesterday"}</span>
    </span>
  );
}

function Row({ e, i, ship, tierColor }: { e: LeagueEntry; i: number; ship?: ShipThumb; tierColor?: string }) {
  const podium = PODIUM[e.rank];
  return (
    <li
      className="sps-row-in sps-row group relative grid grid-cols-[40px_44px_minmax(0,1fr)_auto] items-center gap-x-2.5 rounded-[20px] border-[1.5px] px-2.5 py-2 sm:grid-cols-[48px_56px_minmax(0,1fr)_auto] sm:gap-x-3.5 sm:px-3.5"
      style={{
        animationDelay: `${i * 55}ms`,
        background: podium
          ? `linear-gradient(90deg, ${podium.tint} 0%, rgba(23,18,63,.55) 70%)`
          : "rgba(13,10,44,.55)",
        borderColor: podium ? `${podium.color}66` : "rgba(255,255,255,.08)",
        boxShadow: e.rank === 1 ? "0 0 24px rgba(255,212,92,.18)" : undefined,
      }}
    >
      {/* Rank: crown + place on the podium, a plain number below it. */}
      <span className="relative flex h-11 items-center justify-center">
        <span className="sr-only">Rank {e.rank}</span>
        {podium ? (
          <>
            <Image src={podium.crown} alt="" width={128} height={128} sizes="40px" className="size-10 [filter:drop-shadow(0_3px_6px_rgba(0,0,0,.45))]" />
            <span
              aria-hidden="true"
              className="absolute -bottom-1 rounded-full px-1.5 font-display text-[12px] leading-[1.35] font-bold text-surface"
              style={{ background: podium.color }}
            >
              {e.rank}
            </span>
          </>
        ) : (
          <span aria-hidden="true" className="font-display text-xl font-bold text-text-subtle">
            {e.rank}
          </span>
        )}
      </span>

      {/* The pilot's ship (their hull). */}
      <span className="flex h-11 items-center justify-center sm:h-12">
        {ship && (
          <Image
            src={ship.image}
            alt=""
            width={ship.width}
            height={ship.height}
            sizes="56px"
            className="max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-6 [filter:drop-shadow(0_4px_8px_rgba(0,0,0,.5))]"
          />
        )}
      </span>

      {/* Name chip + country, tier line + trend. */}
      <span className="flex min-w-0 flex-col gap-1">
        <span className="flex min-w-0 items-center gap-1.5">
          <span
            className="truncate rounded-full border-[1.5px] px-2.5 py-px font-display text-[15px] font-bold sm:text-[16px]"
            style={{
              color: podium?.color ?? "#FFFFFF",
              borderColor: podium ? `${podium.color}B3` : "rgba(255,255,255,.55)",
              background: podium ? `${podium.color}1F` : "rgba(255,255,255,.08)",
            }}
          >
            {e.name}
          </span>
          {e.country && (
            <abbr
              title={e.country}
              className="shrink-0 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-extrabold tracking-[.08em] text-text-muted no-underline"
            >
              {e.country}
            </abbr>
          )}
        </span>
        <span className="flex items-center gap-1.5 pl-1">
          {e.tier && (
            <>
              <Image src={`/images/league/tier_${e.tier}.webp`} alt="" width={128} height={128} sizes="18px" className="size-[18px]" />
              <span className="text-[11px] font-extrabold tracking-[.08em] uppercase" style={{ color: tierColor ?? "#B9AEF0" }}>
                {tierLabel(e.tier, e.division)}
              </span>
            </>
          )}
          <Trend e={e} />
        </span>
      </span>

      {/* Score. */}
      <span className="flex items-center gap-1.5 text-right font-display text-[17px] font-bold text-white tabular-nums sm:text-lg">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="#FFE66D" className="shrink-0">
          <path d={STAR} />
        </svg>
        {scoreFormat.format(e.score)}
        <span className="sr-only"> points</span>
      </span>
    </li>
  );
}

/** This week / All time tabs over a top-10 board, styled after the game's league screen. */
export function LeagueTabs({ boards, tabs, rankColors, ships, emptyText, offlineText, refreshNote }: LeagueTabsProps) {
  const { scope, scopes, select, onKeyDown, setTabRef, boardRef } = useLeagueTabsHandler();
  const board = boards[scope];

  return (
    <div ref={boardRef} className="relative overflow-hidden rounded-[30px] border-2 border-white/12 bg-[rgba(23,18,63,.78)] p-3 shadow-[0_24px_60px_rgba(0,0,0,.5),inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-md sm:p-4">
      {/* Gold-to-pink rim light along the top edge. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,#FFD45C,#FF7FB6,transparent)]" />

      <div role="tablist" aria-label="League board" className="flex rounded-full border border-white/10 bg-black/30 p-1">
        {scopes.map((s) => {
          const on = s === scope;
          return (
            <button
              key={s}
              ref={setTabRef(s)}
              id={`league-tab-${s}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="league-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(s)}
              onKeyDown={onKeyDown}
              className={cn(
                "min-h-11 flex-1 cursor-pointer rounded-full px-4 font-display text-[17px] font-semibold transition-[background,color,box-shadow] duration-200",
                on
                  ? "bg-[linear-gradient(180deg,#8C74FF,#6B55E8)] text-white shadow-[0_0_18px_rgba(140,116,255,.55),inset_0_1px_0_rgba(255,255,255,.35)]"
                  : "bg-transparent text-text-subtle hover:text-white"
              )}
            >
              {tabs[s]}
            </button>
          );
        })}
      </div>

      <div id="league-panel" role="tabpanel" aria-labelledby={`league-tab-${scope}`} className="pt-3">
        {!board ? (
          <p className="m-0 px-4 py-12 text-center text-text-muted">{offlineText}</p>
        ) : board.entries.length === 0 ? (
          <p className="m-0 px-4 py-12 text-center text-text-muted">{emptyText}</p>
        ) : (
          // Keyed by tab so the rows replay their entrance when the tab changes
          // (not on the background refresh).
          <ol key={scope} className="m-0 flex list-none flex-col gap-2 p-0">
            {board.entries.map((e, i) => (
              <Row key={`${e.rank}-${e.name}-${i}`} e={e} i={i} ship={ships[e.ship]} tierColor={rankColors[e.tier]} />
            ))}
          </ol>
        )}
        {board && board.entries.length > 0 && (
          <p className="m-0 flex items-center gap-2 px-2 pt-3 text-xs text-text-subtle">
            <span aria-hidden="true" className="sps-tw size-1.5 rounded-full bg-mint shadow-[0_0_8px_#3FE0B8]" />
            {board.total > 0 && `${scoreFormat.format(board.total)} pilots ranked · `}
            {refreshNote}
          </p>
        )}
      </div>
    </div>
  );
}
