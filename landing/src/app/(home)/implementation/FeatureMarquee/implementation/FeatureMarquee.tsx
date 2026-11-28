import { Fragment } from "react";
import { site } from "@/content/site";

/** Gold band tilted −1.2°, scrolling left forever (list twice, −50 %, 28 s). Decorative. */
export function FeatureMarquee() {
  const items = [...site.marquee, ...site.marquee];
  return (
    // overflow-x: clip keeps the over-wide tilted band from widening the page
    // (vertical overflow from the tilt stays visible).
    <div aria-hidden="true" className="relative z-10 overflow-x-clip">
    <div
      className="relative mx-[-20px] -mt-[18px] -rotate-[1.2deg] overflow-hidden border-y-[3px] border-t-gold-light border-b-orange bg-gold text-surface"
    >
      <div className="sps-marq flex w-max gap-10 py-4 font-display text-[22px] font-bold tracking-[.08em] whitespace-nowrap">
        {items.map((item, i) => (
          <Fragment key={i}>
            <span>{item}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" className="self-center" fill="currentColor">
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
            </svg>
          </Fragment>
        ))}
      </div>
    </div>
    </div>
  );
}
