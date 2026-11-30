import { site } from "@/content/site";

// Plain <a>, not next/link: <Link> preloads its page in the background with a
// no-store request that Amplify's CDN can't cache, so it would run the server on
// every visit. A click on a plain link loads the page from the CDN instead.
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
                <a href={l.href} className="inline-flex min-h-11 items-center text-[#FFD45C] hover:text-gold-light">
                  {l.label}
                </a>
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
