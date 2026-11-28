import { getFeatureTile } from "@/content/site";
import { TileShell } from "../../TileShell";
import { TileText } from "../../TileText";

export function DevicesTile() {
  const tile = getFeatureTile("devices");
  return (
    <TileShell tile={tile}>
      <TileText tile={tile} />
      <ul className="m-0 mt-auto flex list-none flex-wrap gap-2.5 p-0">
        {(tile.chips ?? []).map((chip) => (
          <li
            key={chip}
            className="rounded-[10px] border-2 border-surface bg-surface px-3.5 py-2 font-display text-base font-semibold tracking-[.04em] text-gold-light"
          >
            {chip}
          </li>
        ))}
      </ul>
    </TileShell>
  );
}
