import Link from "next/link";
import { site } from "@/content/site";

export function AppFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/[.08]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-[clamp(20px,4vw,40px)] pt-8 pb-10 text-sm text-text-subtle">
        <span>{site.footer.copyright.replace("{year}", String(year))}</span>
        <ul className="m-0 flex list-none flex-wrap gap-x-[22px] gap-y-1 p-0">
          {site.footer.links.map((l) => (
            <li key={l.href}>
              {l.href.startsWith("/") ? (
                <Link href={l.href} className="inline-flex min-h-11 items-center text-[#FFD45C] hover:text-gold-light">
                  {l.label}
                </Link>
              ) : (
                <a href={l.href} className="inline-flex min-h-11 items-center text-[#FFD45C] hover:text-gold-light">
                  {l.label}
                </a>
              )}
            </li>
          ))}
        </ul>
        <span className="basis-full text-xs text-[#9C91D6]">{site.footer.legal}</span>
      </div>
    </footer>
  );
}
