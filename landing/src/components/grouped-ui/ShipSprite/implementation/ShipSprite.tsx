import Image from "next/image";
import type { CSSProperties } from "react";
import type { Ship } from "@/content/site";
import { cn } from "@/lib/utils";

interface ShipSpriteProps {
  ship: Ship;
  /** Positioning / float animation classes for the wrapper. */
  className?: string;
  style?: CSSProperties;
  /** `sizes` hint for next/image. */
  sizes: string;
  priority?: boolean;
  /** Booster flames (one per nozzle from site.json). Off for the picker and the Hangar tile. */
  flames?: boolean;
  /** CSS filter for the drop shadow under the ship. */
  shadow?: string;
  /** Empty for decorative ships. */
  alt?: string;
}

/**
 * A ship render with its booster flames. Flames sit behind the image at the
 * nozzle positions measured from the 3D models (site.json → ships.items[].boosters):
 * left/top = nozzle centre in % of the image box, width in % of the image width,
 * height 150 % of the image height, all tilted 14.7° (shared 3/4 camera).
 */
export function ShipSprite({
  ship,
  className,
  style,
  sizes,
  priority = false,
  flames = true,
  shadow = "drop-shadow(0 14px 22px rgba(0,0,0,.55))",
  alt = "",
}: ShipSpriteProps) {
  return (
    <div className={cn("relative", className)} style={style}>
      {flames &&
        ship.boosters.map((b, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="sps-flame"
            style={{ left: `${b.leftPct}%`, top: `${b.topPct}%`, width: `${b.widthPct}%` }}
          />
        ))}
      <Image
        src={ship.image}
        alt={alt}
        aria-hidden={alt === "" ? true : undefined}
        width={ship.width}
        height={ship.height}
        sizes={sizes}
        priority={priority}
        className="relative block h-auto w-full"
        style={{ filter: shadow }}
      />
    </div>
  );
}
