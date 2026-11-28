import { Fragment } from "react";
import Image from "next/image";
import { PlayStoreButton } from "@/components/grouped-ui/PlayStoreButton";
import { ShipSprite } from "@/components/grouped-ui/ShipSprite";
import { AppConfigEnum } from "@/enum";
import { getShip, site } from "@/content/site";

// Float rhythm per formation slot, in site.json order.
const FLOATS = ["sps-f1", "sps-f3", "sps-f2", "sps-f2", "sps-f1", "sps-f3", "sps-f3", "sps-f1", "sps-f2"];

/** Final call to action: countdown, title, Play button, and the whole fleet in a V over a glowing planet rim. */
export function LaunchCTA() {
  const { launch } = site;
  const last = launch.countdown.length - 1;
  return (
    <section
      aria-labelledby="launch-title"
      className="relative overflow-hidden bg-bg px-[clamp(20px,4vw,40px)] pt-[clamp(80px,10vw,130px)]"
    >
      <div
        aria-hidden="true"
        className="absolute top-[18%] left-1/2 aspect-[2] w-[70%] -translate-x-1/2 rounded-full bg-[#6B3FD9] opacity-[.28] blur-[90px]"
      />

      <div className="relative z-[2] mx-auto flex max-w-[900px] flex-col items-center gap-5 text-center">
        <p className="m-0 inline-flex items-center gap-3.5 font-display text-xl font-bold tracking-[.3em] text-cyan"
        >
          {launch.countdown.map((c, i) => (
            <Fragment key={c}>
              <span style={i === last ? { color: "#FFC23D" } : undefined}>
                {c}
              </span>
              {i < last && <span aria-hidden="true" className="h-0.5 w-6 bg-cyan/50" />}
            </Fragment>
          ))}
        </p>
        <h2
          id="launch-title"
          className="m-0 font-display text-[clamp(44px,7.4vw,104px)] leading-[.9] font-bold text-white uppercase"
        >
          {launch.titleTop}
          <br />
          <span className="sps-logo">{launch.titleAccent}</span>
        </h2>
        <p className="m-0 max-w-[560px] text-[19px] leading-relaxed text-text-muted">{launch.body}</p>
        <div className="flex flex-wrap items-center justify-center gap-[18px] pt-2">
          <PlayStoreButton size="lg" />
          <div className="flex items-center gap-3 text-left">
            <Image
              src="/icons/icon-192.png"
              alt=""
              width={56}
              height={56}
              className="size-14 rounded-[14px] shadow-[0_8px_20px_rgba(0,0,0,.45)]"
            />
            <span className="flex flex-col leading-[1.25]">
              <span className="font-display text-[17px] font-semibold text-white">{AppConfigEnum.appName}</span>
              <span className="text-sm text-text-subtle">{launch.appLine}</span>
            </span>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative z-[1] mx-auto mt-[clamp(30px,5vw,56px)] h-[clamp(300px,38vw,480px)] max-w-[1100px]"
      >
        {launch.formation.map((slot, i) => (
          <ShipSprite
            key={slot.id}
            ship={getShip(slot.id)}
            className={`absolute ${FLOATS[i % FLOATS.length]}`}
            style={{
              left: `calc(${slot.x}% - ${slot.w / 2}%)`,
              top: `${slot.y}%`,
              width: `${slot.w}%`,
              zIndex: Math.round(100 - slot.y),
            }}
            sizes={`(min-width: 1100px) ${Math.round(11 * slot.w)}px, ${slot.w}vw`}
          />
        ))}
      </div>

      <div aria-hidden="true" className="relative z-0 -mt-[120px] h-40">
        <div
          className="absolute top-0 left-1/2 aspect-square w-[170%] -translate-x-1/2 rounded-full border-t-[3px] border-[#FF9AD5]"
          style={{
            background: "radial-gradient(circle at 50% 0%, #4B2FA8 0%, #241A66 18%, #0d0a2c 40%)",
            boxShadow: "0 -30px 90px rgba(255,111,125,.45), 0 -6px 30px rgba(255,194,61,.35)",
          }}
        />
      </div>
    </section>
  );
}
