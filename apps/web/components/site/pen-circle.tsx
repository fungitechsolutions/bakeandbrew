import { cn } from "@/lib/utils";

/**
 * A pen ring drawn around a choice, as on an order pad. The parent has to be
 * positioned.
 */
export function PenCircle({
  drawn,
  className,
}: {
  drawn: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 80"
      preserveAspectRatio="none"
      fill="none"
      className={cn(
        "pointer-events-none absolute overflow-visible stroke-clay",
        className,
      )}
    >
      {/* Overshoots its start, the way a quick ring does. */}
      <path
        d="M58 9 C22 13 3 27 4 43 C6 66 52 76 104 75 C160 74 197 60 196 38 C195 15 146 4 96 5 C66 6 40 10 26 19"
        pathLength={1}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="1 1.2"
        className={cn(
          "transition-[stroke-dashoffset,opacity] ease-out-expo motion-reduce:transition-none",
          drawn
            ? "opacity-100 duration-700 [stroke-dashoffset:0]"
            : "opacity-0 duration-200 [stroke-dashoffset:1.05]",
        )}
      />
    </svg>
  );
}
