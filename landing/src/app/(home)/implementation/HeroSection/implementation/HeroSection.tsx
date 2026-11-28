import { PlayStoreButton } from "@/components/grouped-ui/PlayStoreButton";
import { ShipSprite } from "@/components/grouped-ui/ShipSprite";
import { heroShips, site } from "@/content/site";
import { cn } from "@/lib/utils";

// Float rhythm per hero ship, in site.json order (suncorona, starling, cometdart, sweetfeather, starfall).
const FLOATS = ["sps-f3", "sps-f1", "sps-f2", "sps-f3", "sps-f2"];

const STARS = [
  { left: "40%", top: "8%", size: 6, color: "#FFFFFF", delay: "0s" },
  { left: "88%", top: "48%", size: 5, color: "#FFE7A3", delay: "-1.2s" },
  { left: "12%", top: "58%", size: 4, color: "#7CF7FF", delay: "-2s" },
];

export function HeroSection() {
  const { hero } = site;
  return (
    <div className="sps-sky pt-[84px]">
      <section
        id="top"
        aria-labelledby="hero-title"
        className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-10 px-[clamp(20px,4vw,40px)] pt-[clamp(24px,5vw,56px)] pb-[clamp(56px,8vw,110px)]"
      >
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-[22px]">
          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-cyan/35 bg-surface/75 px-4 py-2">
            <span aria-hidden="true" className="sps-tw size-2 rounded-full bg-cyan" />
            <span className="font-display text-[13px] font-semibold tracking-[.22em] text-cyan">{hero.eyebrow}</span>
          </div>

          <h1 id="hero-title" className="m-0 font-display leading-[.92] font-bold tracking-[-.01em]">
            <span className="block text-[clamp(26px,3.4vw,40px)] font-semibold tracking-[.06em] text-white">
              {hero.titleTop}
            </span>
            <span className="sps-logo block text-[clamp(76px,12vw,152px)]">{hero.titleMain}</span>
          </h1>

          <p className="m-0 font-display text-[clamp(22px,2.6vw,30px)] leading-[1.2] font-semibold text-white">
            {hero.tagline}
          </p>
          <p className="m-0 max-w-[520px] text-lg leading-relaxed text-text-muted">{hero.body}</p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1.5">
            <PlayStoreButton />
            <a
              href="#ships"
              className="inline-flex min-h-16 items-center gap-2 rounded-[18px] border-2 border-white/30 px-6 text-base font-extrabold text-white no-underline transition-colors hover:border-white/60"
            >
              {hero.secondaryCta}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
          </div>

          <dl className="m-0 flex flex-wrap gap-x-7 gap-y-2.5 pt-3.5">
            {hero.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-[13px] font-extrabold tracking-[.14em] text-text-subtle">{s.label}</dt>
                <dd className="m-0 font-display text-[34px] leading-tight font-bold" style={{ color: s.color }}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div aria-hidden="true" className="relative h-[clamp(320px,46vw,600px)] min-w-0 flex-[1_1_460px]">
          <div
            className="absolute top-[52%] left-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,111,125,.35) 0%, rgba(124,90,255,.22) 40%, rgba(13,10,44,0) 70%)",
            }}
          />
          {heroShips.map(({ ship, style, front }, i) => (
            <ShipSprite
              key={ship.id}
              ship={ship}
              priority
              className={cn("absolute", FLOATS[i % FLOATS.length])}
              style={style}
              sizes={`(min-width: 1200px) ${Math.round(560 * (parseFloat(style.width ?? "30") / 100))}px, ${Math.round(parseFloat(style.width ?? "30") * 0.5)}vw`}
              shadow={front ? "drop-shadow(0 20px 40px rgba(0,0,0,.55))" : "drop-shadow(0 12px 24px rgba(0,0,0,.5))"}
            />
          ))}
          {STARS.map((s, i) => (
            <span
              key={i}
              className="sps-tw absolute rounded-full"
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                background: s.color,
                boxShadow: `0 0 12px ${s.color}`,
                animationDelay: s.delay,
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
