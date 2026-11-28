import Image from "next/image";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { AppConfigEnum } from "@/enum";
import { getFeatureTile, site } from "@/content/site";
import { fetchLeagueBoard } from "@/lib/leagueApi";
import { LeagueStandings, type ShipThumb } from "./LeagueStandings";

const TWINKLES = [
  { left: "8%", top: "14%", size: 4, color: "#FFFFFF", delay: "0s" },
  { left: "46%", top: "8%", size: 5, color: "#FFE7A3", delay: "-1.1s" },
  { left: "92%", top: "22%", size: 4, color: "#7CF7FF", delay: "-2s" },
  { left: "30%", top: "88%", size: 3, color: "#FFFFFF", delay: "-0.6s" },
  { left: "70%", top: "92%", size: 4, color: "#FF7FB6", delay: "-1.6s" },
];

/**
 * Live Surge League standings: the game's public all-time board (top
 * site.league.limit), fetched on the server (refreshed every 5 minutes, see
 * LEAGUE_REVALIDATE).
 */
export async function LeagueBoard() {
  const { league } = site;
  // Same request (and cache entry) as the League tile's podium.
  const board = await fetchLeagueBoard("all", league.limit);
  // Rank colours from the League tile (Stardust … Zenith).
  const rankColors = Object.fromEntries(
    (getFeatureTile("league").ranks ?? []).map((r) => [r.name.toLowerCase(), r.color])
  );
  const ships: Record<string, ShipThumb> = Object.fromEntries(
    site.ships.items.map((s) => [s.id, { image: s.image, width: s.width, height: s.height }])
  );

  return (
    <section id="league" aria-labelledby="league-title" className="sps-sky2 relative overflow-x-clip">
      {/* Soft violet / gold nebula glow behind the board. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-10%] aspect-square w-[min(760px,80vw)] -translate-y-1/2 rounded-full opacity-60 blur-[80px]"
        style={{ background: "radial-gradient(circle, rgba(107,63,217,.55), rgba(255,111,125,.18) 55%, transparent 70%)" }}
      />
      {TWINKLES.map((t, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="sps-tw pointer-events-none absolute rounded-full"
          style={{ left: t.left, top: t.top, width: t.size, height: t.size, background: t.color, boxShadow: `0 0 10px ${t.color}`, animationDelay: t.delay }}
        />
      ))}

      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-12 gap-y-10 px-[clamp(20px,4vw,40px)] py-[clamp(72px,9vw,120px)]">
        <Reveal className="flex min-w-0 flex-[1_1_340px] flex-col gap-[18px]">
          <div className="flex items-center gap-4">
            <div className="relative size-[clamp(72px,8vw,96px)] shrink-0">
              <div aria-hidden="true" className="absolute inset-[-30%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.35),transparent_65%)]" />
              <Image
                src="/images/league/tier_zenith.webp"
                alt=""
                width={128}
                height={128}
                sizes="96px"
                className="sps-f1 relative size-full [filter:drop-shadow(0_8px_18px_rgba(0,0,0,.5))]"
              />
            </div>
            <Eyebrow color="var(--gold)">{league.eyebrow}</Eyebrow>
          </div>
          <SectionTitle>
            <span id="league-title">{league.title}</span>
          </SectionTitle>
          <p className="m-0 text-lg leading-relaxed text-text-muted">{league.body}</p>

          <a
            href={AppConfigEnum.playStoreUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-gold px-6 font-extrabold text-surface no-underline shadow-[0_6px_0_rgba(0,0,0,.35)] transition-transform hover:-translate-y-0.5"
          >
            {league.cta}
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </Reveal>

        <div className="min-w-0 flex-[1_1_560px]">
          <LeagueStandings
            board={board}
            title={league.boardTitle}
            rankColors={rankColors}
            ships={ships}
            emptyText={league.empty}
            offlineText={league.offline}
            refreshNote={league.refreshNote}
          />
        </div>
      </div>
    </section>
  );
}
