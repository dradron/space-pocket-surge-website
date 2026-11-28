interface StaticPageProps {
  title: string;
  lastUpdated: string;
  /** Trusted HTML from src/content (never user input). */
  content: string;
}

/** Legal / static page: Fredoka title, Nunito body, max width 760 px. */
export function StaticPage({ title, lastUpdated, content }: StaticPageProps) {
  return (
    <div className="relative pb-20">
      <div className="relative mx-auto max-w-[760px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
        <div className="mb-10">
          <h1 className="m-0 font-display text-4xl font-bold leading-none text-white sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm font-semibold text-text-subtle">Last updated: {lastUpdated}</p>
        </div>
        <div className="sps-prose" dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </div>
  );
}
