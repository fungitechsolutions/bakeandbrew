type ErrorPageShellProps = {
  /** May contain one <em> for the italic accent. */
  title: React.ReactNode;
  description: string;
  /** Shown large above the copy. */
  mark?: React.ReactNode;
  actions: React.ReactNode;
};

/** Editorial error / not-found layout used by the app and certificate routes. */
export function ErrorPageShell({
  title,
  description,
  mark,
  actions,
}: ErrorPageShellProps) {
  return (
    <main
      id="main-content"
      className="container-page relative isolate flex min-h-[70svh] flex-col justify-center py-20 font-site sm:py-28"
    >
      {mark}
      <h1
        className="display animate-rise relative max-w-4xl text-[clamp(3.25rem,8.5vw,7.5rem)] text-ink"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        {title}
      </h1>
      <p
        className="animate-rise relative mt-6 max-w-md text-base leading-relaxed text-ink-muted"
        style={{ "--i": 3 } as React.CSSProperties}
      >
        {description}
      </p>
      <div
        className="animate-rise relative mt-10 flex flex-wrap items-center gap-3"
        style={{ "--i": 4 } as React.CSSProperties}
      >
        {actions}
      </div>
    </main>
  );
}
