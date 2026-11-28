"use client";

import Image from "next/image";
import Link from "next/link";
import { AppConfigEnum, PagesEnum } from "@/enum";
import { cn } from "@/lib/utils";
import { useLandingHeaderHandler } from "./useLandingHeaderHandler";

const NAV_LINKS = [
  { label: "Ships", hash: "#ships" },
  { label: "Bosses", hash: "#bosses" },
  { label: "Features", hash: "#features" },
  { label: "League", hash: "#league" },
];

interface LandingHeaderProps {
  /** `overlay` floats over the hero sky (landing); `solid` sits in the flow (other pages). */
  variant?: "overlay" | "solid";
}

/**
 * Logo + Ships / Bosses / Features anchors + white "Play now" pill.
 * Under 768 px the anchors move into a menu button; Play now stays visible.
 */
export function LandingHeader({ variant = "overlay" }: LandingHeaderProps) {
  const { menuOpen, toggleMenu, closeMenu, menuRef, buttonRef } = useLandingHeaderHandler();
  // On the landing page the anchors are same-page; elsewhere they lead back to it.
  const anchorPrefix = variant === "overlay" ? "" : PagesEnum.landing;

  return (
    <header className={cn("z-30 w-full", variant === "overlay" ? "absolute inset-x-0 top-0" : "relative")}>
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-[clamp(16px,4vw,40px)] py-5"
      >
        <Link
          href={variant === "overlay" ? "#top" : PagesEnum.landing}
          aria-label={`${AppConfigEnum.appName}, home`}
          className="flex min-h-11 items-center gap-3 text-white no-underline"
        >
          <Image
            src="/icons/icon-192.png"
            alt=""
            width={44}
            height={44}
            priority
            className="size-11 rounded-xl shadow-[0_4px_16px_rgba(0,0,0,.4)]"
          />
          <span className="hidden font-display text-xl font-semibold tracking-[.01em] min-[480px]:inline">
            {AppConfigEnum.appName}
          </span>
        </Link>

        <div className="flex items-center gap-[clamp(8px,2.4vw,28px)]">
          <ul className="m-0 hidden list-none items-center gap-[clamp(14px,2.4vw,28px)] p-0 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.hash}>
                <a
                  href={`${anchorPrefix}${l.hash}`}
                  className="inline-flex min-h-11 items-center text-[15px] font-bold text-text-muted no-underline transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            ref={buttonRef}
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-white/25 bg-surface/60 text-white md:hidden"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>

          <a
            href={AppConfigEnum.playStoreUrl}
            target="_blank"
            rel="noopener"
            aria-label={`Play ${AppConfigEnum.appName} now on Google Play`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-[18px] text-[15px] font-extrabold whitespace-nowrap text-surface no-underline transition-transform hover:-translate-y-0.5"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
              <path d="M6 4l14 8-14 8z" />
            </svg>
            Play now
          </a>
        </div>

        <div
          ref={menuRef}
          id="mobile-nav"
          hidden={!menuOpen}
          className="absolute top-full right-[clamp(16px,4vw,40px)] left-[clamp(16px,4vw,40px)] rounded-3xl border-2 border-white/15 bg-surface/95 p-2 shadow-[0_20px_50px_rgba(0,0,0,.5)] backdrop-blur md:hidden"
        >
          <ul className="m-0 flex list-none flex-col p-0">
            {NAV_LINKS.map((l) => (
              <li key={l.hash}>
                <a
                  href={`${anchorPrefix}${l.hash}`}
                  onClick={closeMenu}
                  className="flex min-h-12 items-center rounded-2xl px-4 font-display text-lg font-semibold text-white no-underline hover:bg-white/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
