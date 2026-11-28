import type { FeatureTile } from "@/content/site";

/** Tile <h3> + body, in the tile's own colours (site.json → titleColor / bodyColor). */
export function TileText({ tile }: { tile: FeatureTile }) {
  return (
    <>
      <h3
        className="m-0 font-display text-[clamp(26px,2.6vw,34px)] leading-none font-bold tracking-[.01em] uppercase"
        style={{ color: tile.titleColor ?? "#FFFFFF" }}
      >
        {tile.title}
      </h3>
      <p className="m-0 max-w-[420px] text-base leading-[1.55]" style={{ color: tile.bodyColor ?? "#D9D2FF" }}>
        {tile.body}
      </p>
    </>
  );
}
