"use client";

import Image from "next/image";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { site } from "@/content/site";
import { useShipShowcaseHandler } from "./useShipShowcaseHandler";

/**
 * Ship picker (9 buttons on top) with the preview directly under it. Both fit
 * in one screen on a 1366 × 768 laptop and a 390 × 844 phone.
 */
export function ShipShowcase() {
  const ships = site.ships.items;
  const { picked, pick, onKeyDown, setButtonRef } = useShipShowcaseHandler(ships.length);
  const sel = ships[picked];

  return (
    <section
      id="ships"
      aria-labelledby="ships-title"
      className="mx-auto max-w-[1200px] px-[clamp(16px,4vw,40px)] pt-[clamp(72px,9vw,120px)] pb-[clamp(48px,6vw,80px)]"
    >
      <div className="mb-[clamp(28px,4vw,44px)] flex flex-col items-center gap-3 text-center">
        <Eyebrow>{site.ships.eyebrow}</Eyebrow>
        <SectionTitle>
          <span id="ships-title">{site.ships.title}</span>
        </SectionTitle>
        <p className="m-0 max-w-[620px] text-lg leading-relaxed text-text-muted">{site.ships.body}</p>
      </div>

      <div
        className="relative flex flex-col gap-5 overflow-hidden rounded-[32px] border-2 p-[clamp(14px,3vw,32px)] transition-[border-color] duration-300"
        style={{ background: "linear-gradient(160deg, #241A66 0%, #17123F 70%)", borderColor: sel.color }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[10%] right-[-10%] aspect-square w-[60%] rounded-full opacity-20 blur-[70px] transition-[background] duration-300"
          style={{ background: sel.color }}
        />

        <div role="group" aria-label="Choose a ship" className="relative flex flex-wrap justify-center gap-2 sm:gap-2.5">
          {ships.map((s, i) => {
            const on = i === picked;
            return (
              <button
                key={s.id}
                ref={setButtonRef(i)}
                type="button"
                onClick={() => pick(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                tabIndex={on ? 0 : -1}
                aria-pressed={on}
                aria-controls="ship-preview"
                aria-label={s.name}
                title={s.name}
                className="sps-shipbtn flex size-[84px] cursor-pointer items-center justify-center rounded-[20px] border-[3px] p-1.5"
                style={
                  on
                    ? { background: "rgba(255,255,255,.14)", borderColor: s.color, boxShadow: `0 0 22px ${s.color}` }
                    : { background: "rgba(13,10,44,.6)", borderColor: "rgba(255,255,255,.1)" }
                }
              >
                <Image
                  src={s.image}
                  alt={`${s.name} ship`}
                  width={s.width}
                  height={s.height}
                  sizes="72px"
                  className="size-full object-contain"
                  style={{ opacity: on ? 1 : 0.8 }}
                />
              </button>
            );
          })}
        </div>

        <div
          id="ship-preview"
          aria-live="polite"
          className="relative flex flex-wrap-reverse items-center gap-x-8 gap-y-3"
        >
          {/* Every ship's text is in the page (search engines read all 9); only the
              picked one shows, like tabs. */}
          {ships.map((s, i) => (
            <div key={s.id} className={i === picked ? "flex min-w-0 flex-[1_1_340px] flex-col gap-3.5" : "hidden"}>
              <span className="font-display text-[13px] font-semibold tracking-[.22em]" style={{ color: s.color }}>
                SHIP {i + 1} OF {ships.length}
              </span>
              <h3 className="m-0 font-display text-[clamp(32px,4vw,52px)] leading-none font-bold text-white">
                {s.name}
              </h3>
              <div className="flex flex-col gap-2 rounded-[20px] border border-white/10 bg-bg/60 px-5 py-[18px]">
                <span className="text-xs font-extrabold tracking-[.18em] text-text-subtle">SPECIAL ATTACK</span>
                <span className="font-display text-[clamp(24px,2.4vw,30px)] leading-tight font-bold" style={{ color: s.color }}>
                  {s.special}
                </span>
                <span className="text-[17px] leading-[1.55] text-text">{s.description}</span>
              </div>
            </div>
          ))}
          <div className="flex min-h-[clamp(170px,26vw,340px)] min-w-0 flex-[1_1_300px] items-center justify-center">
            <Image
              key={sel.id}
              src={sel.image}
              alt={sel.name}
              width={sel.width}
              height={sel.height}
              sizes="(min-width: 768px) 400px, 70vw"
              className="sps-f1 h-auto max-h-[clamp(170px,26vw,340px)] w-auto max-w-[min(100%,400px)] object-contain"
              style={{ filter: "drop-shadow(0 24px 40px rgba(0,0,0,.55))" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
