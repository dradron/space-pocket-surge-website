import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small Fredoka caps label above a section title. */
export function Eyebrow({
  children,
  color = "var(--cyan)",
  className,
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span className={cn("font-display text-[13px] font-semibold tracking-[.22em]", className)} style={{ color }}>
      {children}
    </span>
  );
}

/** Section <h2>: Fredoka 700, white, fluid size. */
export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={cn("m-0 font-display text-[clamp(36px,5vw,60px)] font-bold leading-none text-white", className)}>
      {children}
    </h2>
  );
}
