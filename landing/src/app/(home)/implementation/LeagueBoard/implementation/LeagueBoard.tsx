import Image from "next/image";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { AppConfigEnum } from "@/enum";
import { getFeatureTile, site } from "@/content/site";
import { fetchLeagueBoard } from "@/lib/leagueApi";
import { formatTimeLeft } from "@/lib/leagueBoard";
import { LeagueTabs, type ShipThumb } from "./LeagueTabs";

const TWINKLES = [
  { left: "8%", top: "14%", size: 4, color: "#FFFFFF", delay: "0s" },
  { left: "46%", top: "8%", size: 5, color: "#FFE7A3", delay: "-1.1s" },
  { left: "92%", top: "22%", size: 4, color: "#7CF7FF", delay: "-2s" },
  { left: "30%", top: "88%", size: 3, color: "#FFFFFF", delay: "-0.6s" },
  { left: "70%", top: "92%", size: 4, color: "#FF7FB6", delay: "-1.6s" },
];

/**
 * Live Surge League standings: the game's public weekly and all-time boards,
 * fetched on the server (refreshed every 5 minutes, see LEAGUE_REVALIDATE).
 */
export async function LeagueBoard() {
  const { league } = site;
  const [week, all] = await Promise.all([
    fetchLeagueBoard("week", league.limit),
    fetchLeagueBoard("all", league.limit),
  ]);
  // Rank colours from the League tile (Stardust … Zenith).
  const rankColors = Object.fromEntries(
    (getFeatureTile("league").ranks ?? []).map((r) => [r.name.toLowerCase(), r.color])
  );
  const ships: Record<string, ShipThumb> = Object.fromEntries(
    site.ships.items.map((s) => [s.id, { image: s.image, width: s.width, height: s.height }])
  );
  const timeLeft = week?.resetsAt ? formatTimeLeft(week.resetsAt - week.now) : null;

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

          {timeLeft && (
            <div className="flex items-center gap-3 self-start rounded-[20px] border-[1.5px] border-[rgba(255,230,140,.6)] bg-[linear-gradient(180deg,rgba(255,212,92,.18),rgba(224,138,30,.08))] px-4 py-3 shadow-[0_0_22px_rgba(255,212,92,.18)]">
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFD45C" strokeWidth="2.4" strokeLinecap="round">
                <circle cx="12" cy="13" r="8" />
                <path d="M12 9v4l2.5 2M9 2h6" />
              </svg>
              <span className="flex flex-col leading-tight">
                <span className="text-[11px] font-extrabold tracking-[.14em] text-[#FFE7A3] uppercase">{league.resetsLabel}</span>
                <span className="font-display text-[26px] font-bold text-gold">{timeLeft}</span>
              </span>
            </div>
          )}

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
          <LeagueTabs
            boards={{ week, all }}
            tabs={league.tabs}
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
