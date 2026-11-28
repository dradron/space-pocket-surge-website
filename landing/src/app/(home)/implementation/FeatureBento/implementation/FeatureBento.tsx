import { Reveal } from "@/components/ui/reveal";
import { site } from "@/content/site";
import { BuildTile } from "./BuildTile";
import { MissionsTile } from "./MissionsTile";
import { LeagueTile } from "./LeagueTile";
import { HangarTile } from "./HangarTile";
import { RewardsTile } from "./RewardsTile";
import { DevicesTile } from "./DevicesTile";

/** "Easy to learn. Hard to master." — 6 tiles on a 6-column grid, one column under 820 px. */
export function FeatureBento() {
  const { features } = site;
  return (
    <section id="features" aria-labelledby="features-title" className="sps-sky2 py-[clamp(72px,9vw,120px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,4vw,40px)]">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="features-title"
            className="m-0 font-display text-[clamp(40px,6vw,76px)] leading-[.92] font-bold text-white uppercase"
          >
            {features.titleTop}
            <br />
            <span className="sps-logo">{features.titleAccent}</span>
          </h2>
          <p className="m-0 max-w-[380px] text-[17px] leading-relaxed text-text-muted">{features.body}</p>
        </Reveal>
        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 min-[820px]:grid-cols-6">
          <BuildTile />
          <MissionsTile />
          <LeagueTile />
          <HangarTile />
          <RewardsTile />
          <DevicesTile />
        </ul>
      </div>
    </section>
  );
}
