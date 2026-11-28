import Image from "next/image";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/content/site";

export function BossRoster() {
  const { bosses } = site;
  return (
    <section
      id="bosses"
      aria-labelledby="bosses-title"
      className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12 px-[clamp(20px,4vw,40px)] py-[clamp(72px,9vw,120px)]"
    >
      <Reveal className="flex min-w-0 flex-[1_1_440px] flex-col gap-[18px]">
        <Eyebrow color="var(--orange)">{bosses.eyebrow}</Eyebrow>
        <SectionTitle>
          <span id="bosses-title">{bosses.title}</span>
        </SectionTitle>
        <p className="m-0 text-lg leading-relaxed text-text-muted">{bosses.body}</p>
        <p className="m-0 text-base font-bold text-[#FFB08F]">{bosses.kicker}</p>
      </Reveal>

      <div className="min-w-0 flex-[1_1_440px]">
        <ul aria-label="The six bosses" className="m-0 grid list-none grid-cols-3 gap-[clamp(10px,1.6vw,16px)] p-0">
          {bosses.items.map((b) => (
            <li
              key={b.name}
              className="sps-lift flex flex-col gap-2.5 rounded-3xl border-[3px] bg-surface/85 px-2.5 pt-2.5 pb-3.5 shadow-[0_16px_40px_rgba(0,0,0,.45)]"
              style={{ borderColor: b.color }}
            >
              <Image
                src={b.image}
                alt={b.name}
                width={b.width}
                height={b.height}
                sizes="(min-width: 1024px) 170px, 28vw"
                className="aspect-square h-auto w-full rounded-2xl object-cover"
              />
              <span className="text-center font-display text-[clamp(14px,1.6vw,17px)] leading-[1.15] font-semibold text-white">
                {b.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
