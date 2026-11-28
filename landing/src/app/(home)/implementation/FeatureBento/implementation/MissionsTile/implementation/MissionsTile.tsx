import { getFeatureTile } from "@/content/site";
import { TileShell } from "../../TileShell";
import { TileText } from "../../TileText";

const STAR = "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z";

// The game's Nova Map galaxy view (space-pocket-surge: data/adventure/map_layout.json
// → galaxy, sectors.json, screens/adventure/map_lane.gd), laid on its side to fit the tile:
// the six sector planets zigzag along the space lane, each with its gold star-progress
// ring; the pilot's current sector has the pulsing cyan ring and the parked ship;
// sectors not reached yet are dimmed (galaxy.locked).
const W = 600;
const H = 290;
const PLANET = 100;
const PLANETS = ["s1_jelly", "s2_saucer", "s3_deep", "s4_rock", "s5_spike", "s6_heart"].map((p, i) => ({
  src: `/images/planets/planet_${p}.webp`,
  x: 58 + i * 96.8,
  y: i % 2 === 0 ? 192 : 98,
}));
/** Star progress per sector (0-1): sector 1 done, sector 2 under way, the rest locked. */
const PROGRESS = [1, 0.4, 0, 0, 0, 0];
const CURRENT = 1;

// Lane: through every planet, entering from the bottom-left and leaving top-right.
const LANE_PTS = [{ x: -20, y: 270 }, ...PLANETS, { x: W + 20, y: 20 }];
const LANE = LANE_PTS.map((p, i) => {
  if (i === 0) return `M${p.x} ${p.y}`;
  const a = LANE_PTS[i - 1];
  const dx = (p.x - a.x) / 2;
  return `C${a.x + dx} ${a.y} ${p.x - dx} ${p.y} ${p.x} ${p.y}`;
}).join(" ");

// Lane strokes (lane_style: glow, edge, body, sheen) at ~0.6 of the game's point sizes.
const STROKES = [
  { color: "#7C6CE0", opacity: 0.22, width: 28 },
  { color: "#9B7CFF", opacity: 0.85, width: 19 },
  { color: "#120A3A", opacity: 0.88, width: 18 },
  { color: "#FFFFFF", opacity: 0.07, width: 11 },
];

const RING_R = PLANET * 0.5;
const RING_LEN = 2 * Math.PI * RING_R;

function NovaMap() {
  return (
    <div
      aria-hidden="true"
      className="mt-auto overflow-hidden rounded-[20px] border-[3px] border-[#FFC3DD]/70 shadow-[inset_0_0_40px_rgba(124,108,224,.35)]"
      style={{ background: "radial-gradient(120% 140% at 50% 0%, #2A1670 0%, #120A3A 55%, #0A051E 100%)" }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full">
        <defs>
          <filter id="nova-locked">
            <feColorMatrix type="saturate" values="0.35" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="0.85" />
              <feFuncG type="linear" slope="0.85" />
              <feFuncB type="linear" slope="0.85" />
            </feComponentTransfer>
          </filter>
        </defs>

        {/* Far stars */}
        {[
          [40, 40], [130, 22], [210, 250], [300, 30], [380, 266], [470, 150], [560, 240], [250, 150], [520, 36], [150, 160], [400, 70],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.2} fill="#FFFFFF" opacity={i % 2 ? 0.45 : 0.7} />
        ))}

        {/* Space lane */}
        {STROKES.map((s, i) => (
          <path key={i} d={LANE} fill="none" stroke={s.color} strokeOpacity={s.opacity} strokeWidth={s.width} strokeLinecap="round" />
        ))}
        {/* Centre lights: dim lilac along the whole lane... */}
        <path
          d={LANE}
          fill="none"
          stroke="rgba(201,184,255,.35)"
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray="0 9"
          className="sps-lane-lights"
        />
        {/* ...and lit cyan up to where the pilot is (lit_to). */}
        <path
          d={LANE}
          fill="none"
          stroke="#BFFBFF"
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray="0 9"
          className="sps-lane-lights"
          style={{ filter: "drop-shadow(0 0 3px #4FE3FF)" }}
          mask="url(#nova-lit)"
        />
        <mask id="nova-lit" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <rect x="0" y="0" width={PLANETS[CURRENT].x} height={H} fill="#FFFFFF" />
        </mask>

        {PLANETS.map((p, i) => {
          const locked = i > CURRENT;
          return (
            <g key={p.src} opacity={locked ? 0.75 : 1}>
              {i === CURRENT && (
                <>
                  <circle cx={p.x} cy={p.y} r={RING_R + 12} fill="#4FE3FF" opacity={0.12} />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={RING_R + 7}
                    fill="none"
                    stroke="#4FE3FF"
                    strokeOpacity={0.9}
                    strokeWidth={2.5}
                    className="sps-ring-pulse"
                  />
                </>
              )}
              <image
                href={p.src}
                x={p.x - PLANET / 2}
                y={p.y - PLANET / 2}
                width={PLANET}
                height={PLANET}
                filter={locked ? "url(#nova-locked)" : undefined}
              />
              {/* Star progress ring: track + gold fill from 12 o'clock, clockwise. */}
              <circle cx={p.x} cy={p.y} r={RING_R} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth={3} />
              {PROGRESS[i] > 0 && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={RING_R}
                  fill="none"
                  stroke="#FFC23D"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeDasharray={`${RING_LEN * PROGRESS[i]} ${RING_LEN}`}
                  transform={`rotate(-90 ${p.x} ${p.y})`}
                />
              )}
            </g>
          );
        })}

        {/* The pilot's ship parked by the current planet (galaxy.current.ship_offset). */}
        <image
          href="/images/ships/ship_starling.webp"
          x={PLANETS[CURRENT].x + 34}
          y={PLANETS[CURRENT].y + 8}
          width={66}
          height={52}
          style={{ filter: "drop-shadow(0 6px 8px rgba(0,0,0,.5))" }}
        />
      </svg>
    </div>
  );
}

export function MissionsTile() {
  const tile = getFeatureTile("missions");
  // visual: "huge white '48' and three gold stars" + the Nova Map
  const big = tile.visual?.match(/'(\d+)'/)?.[1] ?? "";
  return (
    <TileShell tile={tile}>
      <div aria-hidden="true" className="flex items-end gap-3">
        <span className="font-display text-[clamp(80px,8vw,112px)] leading-[.8] font-bold text-white [text-shadow:0_6px_0_rgba(120,20,80,.35)]">
          {big}
        </span>
        <span className="mb-1 flex gap-1.5 text-gold-light [filter:drop-shadow(0_3px_0_rgba(120,20,80,.35))]">
          {[0, 1, 2].map((i) => (
            <svg key={i} width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d={STAR} />
            </svg>
          ))}
        </span>
      </div>
      <TileText tile={tile} />
      <NovaMap />
    </TileShell>
  );
}
