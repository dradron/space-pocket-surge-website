"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";

/**
 * Ship picker state. Roving tab index: one Tab stop for the whole picker,
 * arrow keys (and Home / End) move between ships and select them.
 */
export function useShipShowcaseHandler(count: number) {
  const [picked, setPicked] = useState(0);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const pick = useCallback((index: number) => setPicked(index), []);

  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
      let next: number | null = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % count;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + count) % count;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = count - 1;
      if (next === null) return;
      e.preventDefault();
      setPicked(next);
      buttonRefs.current[next]?.focus();
    },
    [count]
  );

  const setButtonRef = useCallback(
    (index: number) => (el: HTMLButtonElement | null) => {
      buttonRefs.current[index] = el;
    },
    []
  );

  return { picked, pick, onKeyDown, setButtonRef };
}
