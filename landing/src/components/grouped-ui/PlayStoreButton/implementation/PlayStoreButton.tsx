import Image from "next/image";
import { AppConfigEnum } from "@/enum";
import { cn } from "@/lib/utils";

interface PlayStoreButtonProps {
  size?: "md" | "lg";
  /** Defaults to AppConfigEnum.playButtonVariant (NEXT_PUBLIC_PLAY_BUTTON). */
  variant?: "badge" | "gold";
  className?: string;
}

const LABEL = `Get ${AppConfigEnum.appName} on Google Play`;

/**
 * The main call to action.
 * - `badge`: Google's official "Get it on Google Play" badge, unmodified
 *   (public/images/brand/google-play-badge.png, downloaded from Google Play's
 *   badge page; the PNG already carries the required clear space).
 * - `gold`: the design's pulsing gold button.
 */
export function PlayStoreButton({
  size = "md",
  variant = AppConfigEnum.playButtonVariant,
  className,
}: PlayStoreButtonProps) {
  if (variant === "badge") {
    // 646 × 250 source incl. clear space; shown 84 / 96 px tall.
    const h = size === "lg" ? 96 : 84;
    const w = Math.round((h * 646) / 250);
    return (
      <a
        href={AppConfigEnum.playStoreUrl}
        target="_blank"
        rel="noopener"
        aria-label={LABEL}
        className={cn("sps-lift -m-[6px] inline-flex shrink-0 rounded-[14px]", className)}
      >
        <Image
          src="/images/brand/google-play-badge.png"
          alt="Get it on Google Play"
          width={646}
          height={250}
          style={{ height: h, width: w }}
          sizes={`${w}px`}
        />
      </a>
    );
  }

  const lg = size === "lg";
  return (
    <a
      href={AppConfigEnum.playStoreUrl}
      target="_blank"
      rel="noopener"
      aria-label={LABEL}
      className={cn(
        "sps-cta inline-flex items-center gap-3.5 bg-gold text-surface no-underline",
        lg ? "min-h-[72px] rounded-[20px] pr-8 pl-6" : "min-h-16 rounded-[18px] pr-7 pl-[22px]",
        className
      )}
    >
      <svg aria-hidden="true" width={lg ? 32 : 30} height={lg ? 32 : 30} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M5 3.5l15 8.5-15 8.5z" />
      </svg>
      <span className="flex flex-col text-left leading-[1.1]">
        <span className="text-xs font-extrabold tracking-[.12em]">GET IT ON</span>
        <span className={cn("font-display font-bold", lg ? "text-[26px]" : "text-2xl")}>Google Play</span>
      </span>
    </a>
  );
}
