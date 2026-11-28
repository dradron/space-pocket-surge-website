"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// Pin at every width (phones included), so scrolling the page moves the rail
// with a mouse wheel, touch or the keyboard. Reduced motion, or no JS (SSR
// snapshot = false): a plain row that scrolls sideways.
const PIN_QUERY = "(prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(PIN_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/**
 * Pinned horizontal rail. The section is `panel height + rail overflow` tall;
 * the panel is `position: sticky`. Progress = how far the section top has
 * scrolled past the viewport top, divided by the overflow. Read in a passive
 * scroll listener, applied once per frame with translate3d (no React render
 * per frame).
 */
export function useScreenshotRailHandler() {
  const pinned = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PIN_QUERY).matches,
    () => false
  );
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [extra, setExtra] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!pinned || !section || !track) {
      if (track) track.style.transform = "";
      return;
    }

    let frame: number | null = null;
    let overflow = 0;

    const apply = () => {
      frame = null;
      const top = section.getBoundingClientRect().top;
      const p = overflow > 0 ? Math.min(1, Math.max(0, -top / overflow)) : 0;
      track.style.transform = `translate3d(${-Math.round(p * overflow)}px, 0, 0)`;
      if (barRef.current) barRef.current.style.width = `${Math.round(p * 1000) / 10}%`;
    };
    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(apply);
    };
    const measure = () => {
      overflow = Math.max(0, Math.round(track.scrollWidth - section.clientWidth));
      setExtra(overflow);
      schedule();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(section);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      if (frame !== null) window.cancelAnimationFrame(frame);
      track.style.transform = "";
    };
  }, [pinned]);

  return { pinned, extra, sectionRef, trackRef, barRef };
}
