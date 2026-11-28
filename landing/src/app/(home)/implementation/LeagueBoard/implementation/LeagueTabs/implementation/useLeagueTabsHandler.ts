"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import type { LeagueScope } from "@/lib/leagueBoard";

const SCOPES: LeagueScope[] = ["week", "all"];
/** How often an open page re-reads the board: the same 5 minutes the server
 *  refreshes it (LEAGUE_REVALIDATE in src/lib/leagueApi.ts), so no refresh is wasted. */
const REFRESH_MS = 5 * 60_000;
/** Live refreshes per page load (30 minutes of updates). Each one is a server
 *  request, so a tab left open on the league section stops costing after this;
 *  reloading the page starts again. */
const MAX_REFRESHES = 6;

/**
 * League tabs: tab state with the ARIA tabs keyboard pattern (arrow keys,
 * Home / End), plus live refresh.
 *
 * The boards are rendered on the server into the page. To refresh them, the
 * page re-reads its own server data (router.refresh): the browser requests the
 * page URL itself, never an API URL, and never the game server.
 *
 * Refreshes happen only while the board is on screen (and the browser tab is
 * visible): a visitor who never scrolls to the league never re-downloads it.
 * Scrolling to it after REFRESH_MS catches up once, straight away. After
 * MAX_REFRESHES the board stays as it is until the page is reloaded.
 */
export function useLeagueTabsHandler() {
  const router = useRouter();
  const [scope, setScope] = useState<LeagueScope>("week");
  const tabRefs = useRef<Record<LeagueScope, HTMLButtonElement | null>>({ week: null, all: null });
  /** The board's outer element, watched for being on screen. */
  const boardRef = useRef<HTMLDivElement>(null);

  const select = useCallback((s: LeagueScope) => setScope(s), []);

  const onKeyDown = useCallback((e: KeyboardEvent<HTMLButtonElement>) => {
    const i = SCOPES.indexOf(scope);
    let next: LeagueScope | null = null;
    if (e.key === "ArrowRight") next = SCOPES[(i + 1) % SCOPES.length];
    else if (e.key === "ArrowLeft") next = SCOPES[(i - 1 + SCOPES.length) % SCOPES.length];
    else if (e.key === "Home") next = SCOPES[0];
    else if (e.key === "End") next = SCOPES[SCOPES.length - 1];
    if (!next) return;
    e.preventDefault();
    setScope(next);
    tabRefs.current[next]?.focus();
  }, [scope]);

  const setTabRef = useCallback(
    (s: LeagueScope) => (el: HTMLButtonElement | null) => {
      tabRefs.current[s] = el;
    },
    []
  );

  // Refresh only while the board is on screen and the browser tab is visible.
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

  return { scope, scopes: SCOPES, select, onKeyDown, setTabRef, boardRef };
}
