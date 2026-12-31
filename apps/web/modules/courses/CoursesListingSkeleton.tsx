/** Placeholder for /courses with the same header and row geometry. */
export function CoursesListingSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading courses"
      className="bg-paper font-site"
    >
      <div className="container-page pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="skeleton-shimmer h-[43.7vw] w-full bg-surface sm:h-[min(12.35vw,11.1rem)]" />
        <div className="mt-10 flex flex-col gap-10 lg:mt-14 lg:flex-row-reverse lg:items-end lg:justify-between">
          <div className="w-full max-w-sm space-y-3">
            <div className="skeleton-shimmer h-4 w-full bg-surface" />
            <div className="skeleton-shimmer h-4 w-11/12 bg-surface" />
            <div className="skeleton-shimmer h-4 w-2/3 bg-surface" />
          </div>
          <div className="skeleton-shimmer h-12 w-full max-w-xl bg-surface" />
        </div>
      </div>

      <div className="container-page pb-20 sm:pb-28">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="grid items-center gap-x-16 gap-y-4 border-t border-hairline py-10 sm:py-14 lg:grid-cols-2"
          >
            <div
              className={`mx-auto aspect-square w-full max-w-[26rem] p-[8.33%] lg:max-w-[36rem] ${i === 1 ? "lg:order-2" : ""}`}
            >
              <div className="skeleton-shimmer size-full rounded-full bg-surface" />
            </div>
            <div>
              <div className="skeleton-shimmer h-[clamp(4rem,9.5vw,9rem)] w-4/5 bg-surface" />
              <div className="skeleton-shimmer mt-5 h-3.5 w-full max-w-md bg-surface" />
              <div className="skeleton-shimmer mt-2 h-3.5 w-4/5 max-w-sm bg-surface" />
              <div className="mt-12 flex max-w-md justify-between border-t border-hairline pt-4">
                <div className="skeleton-shimmer h-4 w-28 bg-surface" />
                <div className="skeleton-shimmer h-4 w-24 bg-surface" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
