"use client";

import Image from "next/image";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { useScreenshotRailHandler } from "./useScreenshotRailHandler";

// Panel height: the small viewport height, capped. No ancestor of the sticky
// panel may be overflow hidden/auto (body uses overflow-x: clip).
const PANEL_H = "min(100svh, 760px)";

/**
 * "Watch the sky explode": scrolling down moves the 7 screenshots sideways
 * while the section is pinned; after the last one the page carries on.
 * Reduced motion or no JS: a normal sideways-scrolling row with scroll-snap.
 */
export function ScreenshotRail() {
  const { pinned, extra, sectionRef, trackRef, barRef } = useScreenshotRailHandler();
  const { screens } = site;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="screens-title"
      className="sps-sky2 relative"
      style={pinned ? { height: `calc(${PANEL_H} + ${extra}px)` } : undefined}
    >
      <div
        className={cn(
          "flex flex-col justify-center gap-8",
          pinned ? "sticky top-0 overflow-x-clip" : "py-[clamp(56px,8vw,96px)]"
        )}
        style={pinned ? { height: PANEL_H } : undefined}
      >
        <div className="mx-auto box-border flex w-full max-w-[1200px] flex-wrap items-end justify-between gap-4 px-[clamp(20px,4vw,40px)]">
          <div className="flex flex-col gap-3">
            <Eyebrow>{screens.eyebrow}</Eyebrow>
            <SectionTitle>
              <span id="screens-title">{screens.title}</span>
            </SectionTitle>
          </div>
          <p className="m-0 max-w-[420px] text-[17px] leading-relaxed text-text-muted">{screens.body}</p>
        </div>

        <div
          role="region"
          aria-label="Game screenshots"
          tabIndex={pinned ? undefined : 0}
          className={cn(
            "w-full",
            !pinned && "sps-noscrollbar snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
          )}
        >
          <ul
            ref={trackRef}
            className="m-0 flex w-max list-none gap-[22px] px-[clamp(20px,4vw,40px)] pt-3 pb-5"
            style={pinned ? { willChange: "transform" } : undefined}
          >
            {screens.items.map((shot) => (
              <li key={shot.image} className="flex-none snap-center">
                <Image
                  src={shot.image}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 1168px) 280px, max(170px, 24vw)"
                  className="sps-poster block aspect-[9/16] h-auto w-[max(170px,min(280px,24vw))] rounded-[26px] object-cover shadow-[0_20px_50px_rgba(0,0,0,.5)]"
                />
              </li>
            ))}
          </ul>
        </div>

        {pinned && (
          <div aria-hidden="true" className="mx-auto box-border w-full max-w-[1200px] px-[clamp(20px,4vw,40px)]">
            <div className="h-1 overflow-hidden rounded bg-white/10">
              <div ref={barRef} className="h-full w-0 rounded bg-gold" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
