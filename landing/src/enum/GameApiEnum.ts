// The game's Convex deployments (see backend/README.md in the game repo). The
// website reads the public league board from one of them, server-side only.
//
// SERVER ONLY. Import this file only from server code (src/lib/leagueApi.ts,
// next.config.ts), never from src/enum/index.ts or a "use client" module, so
// the Convex URLs never reach the browser. e2e/security.spec.ts checks that no
// page or script served to the browser contains ".convex.site".
export const GameApiEnum = {
  /** Release builds of the game: the real league. */
  prod: "https://proper-wren-41.convex.site",
  /** Editor + debug builds: test data only. */
  dev: "https://energetic-ox-961.convex.site",
} as const;

type Env = Record<string, string | undefined>;

/** True for a production deploy: Vercel's production env, or DEPLOY_ENV=production on any host. */
export function isProductionDeploy(env: Env): boolean {
  return env.VERCEL_ENV === "production" || env.DEPLOY_ENV === "production";
}

/**
 * The game server the league board is read from.
 * - GAME_API_URL unset → the dev server under `next dev` (local work never reads
 *   the real league), the production server for any build.
 * - Must be https://<deployment>.convex.site.
 * - A production deploy must use the production server; anything else throws,
 *   so a wrong URL fails the build instead of showing test data on the live site.
 */
export function resolveGameApiUrl(env: Env): string {
  const fallback = env.NODE_ENV === "development" ? GameApiEnum.dev : GameApiEnum.prod;
  const url = (env.GAME_API_URL?.trim() || fallback).replace(/\/+$/, "");
  if (!/^https:\/\/[a-z0-9-]+\.convex\.site$/.test(url)) {
    throw new Error(`GAME_API_URL must look like https://<deployment>.convex.site (got "${url}").`);
  }
  if (isProductionDeploy(env) && url !== GameApiEnum.prod) {
    throw new Error(
      `Production deploy is using the wrong league server: GAME_API_URL="${url}". ` +
        `Production must use ${GameApiEnum.prod} (or leave GAME_API_URL unset).`
    );
  }
  return url;
}
