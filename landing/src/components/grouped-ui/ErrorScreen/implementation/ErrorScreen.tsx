import Link from "next/link";
import { PagesEnum } from "@/enum";

interface ErrorScreenProps {
  code: string;
  title: string;
  body: string;
  onRetry?: () => void;
  digest?: string;
}

/** Full-screen 404 / error state in the game's style: space sky, Fredoka heading, a button home. */
export function ErrorScreen({ code, title, body, onRetry, digest }: ErrorScreenProps) {
  return (
    <main className="sps-sky flex min-h-svh flex-col items-center justify-center px-5 py-24 text-center">
      <p className="sps-logo m-0 font-display text-[clamp(72px,16vw,160px)] font-bold leading-none">{code}</p>
      <h1 className="mt-4 mb-0 font-display text-[clamp(32px,5vw,52px)] font-bold leading-none text-white">{title}</h1>
      <p className="mt-4 mb-0 max-w-[44ch] text-lg leading-relaxed text-text-muted">{body}</p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-12 cursor-pointer items-center rounded-full border-2 border-white/30 px-6 font-extrabold text-white transition-colors hover:border-white"
          >
            Try again
          </button>
        )}
        <Link
          href={PagesEnum.landing}
          className="inline-flex min-h-12 items-center rounded-full bg-gold px-6 font-extrabold text-surface no-underline shadow-[0_6px_0_rgba(0,0,0,.35)] transition-transform hover:-translate-y-0.5"
        >
          Back to the hangar
        </Link>
      </div>
      {digest && <p className="mt-10 text-xs text-text-subtle">Error ref · {digest}</p>}
    </main>
  );
}
