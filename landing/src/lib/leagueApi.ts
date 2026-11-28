import "server-only";

import { resolveGameApiUrl } from "@/enum/GameApiEnum";
import { parseBoard, type LeagueBoard, type LeagueScope } from "./leagueBoard";

/** Seconds between refreshes of the league board (ISR + fetch cache). */
export const LEAGUE_REVALIDATE = 300;

const EPOCH_HEADER = "X-Data-Epoch";

// Resolved on the server only; never sent to the browser.
const GAME_API_URL = resolveGameApiUrl(process.env);

async function get(url: string, epoch?: number): Promise<Response> {
  return fetch(url, {
    headers: {
      Accept: "application/json",
      ...(epoch !== undefined ? { [EPOCH_HEADER]: String(epoch) } : {}),
    },
    next: { revalidate: LEAGUE_REVALIDATE, tags: ["league"] },
    signal: AbortSignal.timeout(5000),
  });
}

/**
 * One public board from the game server (GET /v1/leaderboard, no login).
 * Runs on the website's server only: visitors' browsers never contact the game
 * server. Returns null on any failure so the page still renders.
 */
export async function fetchLeagueBoard(scope: LeagueScope, limit: number): Promise<LeagueBoard | null> {
  const url = `${GAME_API_URL}/v1/leaderboard?scope=${scope}&limit=${limit}`;
  try {
    let res = await get(url);
    // After a game-data reset the server answers 409 data_reset with the current
    // epoch; ask again on that epoch.
    if (res.status === 409) {
      const body = (await res.json().catch(() => null)) as { data_epoch?: unknown } | null;
      if (typeof body?.data_epoch !== "number") return null;
      res = await get(url, body.data_epoch);
    }
    if (!res.ok) return null;
    return parseBoard(await res.json(), limit);
  } catch {
    return null;
  }
}
