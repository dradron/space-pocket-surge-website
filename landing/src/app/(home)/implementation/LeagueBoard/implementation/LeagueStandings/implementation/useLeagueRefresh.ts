"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

/** How often an open page re-reads the board: the same 5 minutes the server
 *  refreshes it (LEAGUE_REVALIDATE in src/lib/leagueApi.ts), so no refresh is wasted. */
const REFRESH_MS = 5 * 60_000;
/** Live refreshes per page load (30 minutes of updates). Each one is a server
 *  request, so a tab left open on the league section stops costing after this;
 *  reloading the page starts again. */
const MAX_REFRESHES = 6;

/**
 * Live refresh for the league board.
 *
 * The board is rendered on the server into the page. To refresh it, the page
 * re-reads its own server data (router.refresh): the browser requests the page
 * URL itself, never an API URL, and never the game server.
 *
 * Refreshes happen only while the board is on screen (and the browser tab is
 * visible): a visitor who never scrolls to the league never re-downloads it.
 * Scrolling to it after REFRESH_MS catches up once, straight away. After
 * MAX_REFRESHES the board stays as it is until the page is reloaded.
 *
 * Returns the ref for the board's outer element (watched for being on screen).
 */
export function useLeagueRefresh() {
  const router = useRouter();
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    let inView = false;
    let last = Date.now(); // the board arrived fresh with the page
    let timer: number | null = null;
    let count = 0;

    const due = () =>
      count < MAX_REFRESHES &&
      inView &&
      document.visibilityState === "visible" &&
      Date.now() - last >= REFRESH_MS;
    const stop = () => {
      if (timer !== null) window.clearInterval(timer);
      timer = null;
    };
    const refreshIfDue = () => {
      if (!due()) return;
      last = Date.now();
      count += 1;
      router.refresh();
      if (count >= MAX_REFRESHES) stop();
    };
    const start = () => {
      if (timer === null && count < MAX_REFRESHES) timer = window.setInterval(refreshIfDue, REFRESH_MS);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) {
        refreshIfDue(); // caught up on arrival if it has been a while
        start();
      } else {
        stop(); // off screen: no timer, no requests
      }
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", refreshIfDue);
    return () => {
      observer.disconnect();
      stop();
      document.removeEventListener("visibilitychange", refreshIfDue);
    };
  }, [router]);

  return boardRef;
}
