/** Placeholder with the course page's hero, section nav and two columns. */
export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading course"
      className="bg-paper font-site"
    >
      <div className="container-page grid gap-x-8 pt-6 pb-14 lg:min-h-[calc(100svh-var(--header-h)-6rem)] lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-[auto_1fr] lg:pt-8 lg:pb-12">
        <div className="skeleton-shimmer h-32 w-4/5 justify-self-center bg-surface lg:col-span-3 lg:h-[min(32svh,19rem)] lg:w-3/5" />
        <div className="aspect-square w-[min(100%,26rem)] justify-self-center p-[7%] lg:col-start-2 lg:row-start-2 lg:-mt-[9svh] lg:w-[min(42vw,54svh,44rem)] lg:p-[3.5%]">
          <div className="skeleton-shimmer size-full rounded-full bg-surface" />
        </div>
        <div className="mt-2 space-y-4 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:w-full lg:max-w-xs lg:self-end">
          <div className="skeleton-shimmer h-9 w-48 bg-surface" />
          <div className="skeleton-shimmer h-4 w-full bg-surface" />
          <div className="skeleton-shimmer h-4 w-4/5 bg-surface" />
          <div className="skeleton-shimmer h-12 w-40 bg-surface" />
        </div>
        <div className="mt-10 lg:col-start-3 lg:row-start-2 lg:mt-0 lg:mb-14 lg:w-full lg:max-w-xs lg:self-end lg:justify-self-end">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex justify-between border-t border-hairline py-4"
            >
              <div className="skeleton-shimmer h-4 w-20 bg-surface" />
              <div className="skeleton-shimmer h-4 w-24 bg-surface" />
            </div>
          ))}
        </div>
      </div>

      <div className="h-12 border-y border-hairline">
        <div className="container-page flex h-full items-center gap-8">
          {[14, 18, 20, 18, 10].map((w, i) => (
            <div
              key={i}
              className="skeleton-shimmer h-3 bg-surface"
              style={{ width: `${w * 0.25}rem` }}
            />
          ))}
        </div>
      </div>

      <div className="container-page grid gap-16 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
        <div className="space-y-6">
          <div className="skeleton-shimmer h-12 w-72 max-w-full bg-surface" />
          <div className="skeleton-shimmer aspect-video bg-surface" />
        </div>
        <div className="skeleton-shimmer h-[28rem] bg-surface" />
      </div>
    </main>
  );
}
