import { ShipSprite } from "@/components/grouped-ui/ShipSprite";
import { getFeatureTile, getShip } from "@/content/site";
import { TileShell } from "../../TileShell";
import { TileText } from "../../TileText";

export function HangarTile() {
  const tile = getFeatureTile("hangar");
  // visual: "Night Owl image floating + 5 paint swatches #EE1F2D #2B5BEA …"
  const swatches = tile.visual?.match(/#[0-9A-Fa-f]{6}/g) ?? [];
  return (
    <TileShell tile={tile}>
      <TileText tile={tile} />
      {/* Narrow (2 of 6 columns) tile: the swatches stack beside the ship. */}
      <div className="mt-auto flex items-center justify-between gap-3">
        <div aria-hidden="true" className="flex flex-col gap-2">
          {swatches.map((c) => (
            <span
              key={c}
              className="size-7 rounded-full border-[3px] border-white shadow-[0_3px_0_rgba(0,0,0,.25)]"
              style={{ background: c }}
            />
          ))}
        </div>
        <ShipSprite
          ship={getShip("nightowl")}
          flames={false}
          sizes="260px"
          className="sps-f1 -mr-1.5 -mb-3.5 w-[min(78%,260px)]"
          shadow="drop-shadow(0 14px 24px rgba(0,0,0,.45))"
        />
      </div>
    </TileShell>
  );
}
