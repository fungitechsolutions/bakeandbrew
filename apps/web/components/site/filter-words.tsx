import Link from "next/link";
import { cn } from "@/lib/utils";

/** Filters set as large type; the current one is underlined in italics. */
export function FilterWords({
  label,
  options,
  className,
}: {
  label: string;
  options: { href: string; label: string; count: number; active: boolean }[];
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex flex-wrap items-baseline gap-x-7 gap-y-2 sm:gap-x-12">
        {options.map((option) => (
          <li key={option.href}>
            <Link
              href={option.href}
              scroll={false}
              aria-current={option.active ? "page" : undefined}
              className={cn(
                "group/word inline-flex items-start gap-1 font-display text-[2rem] leading-tight outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-4 focus-visible:ring-offset-paper sm:text-5xl",
                option.active ? "text-ink" : "text-ink-muted/70 hover:text-ink",
              )}
            >
              <span
                className={cn(
                  "bg-linear-to-r from-clay to-clay bg-size-[0%_2px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-500 ease-out-expo group-hover/word:bg-size-[100%_2px] motion-reduce:transition-none",
                  option.active && "bg-size-[100%_2px] italic",
                )}
              >
                {option.label}
              </span>
              <span
                aria-hidden
                className="mt-1 font-site text-[0.75rem] tabular-nums sm:mt-2"
              >
                {option.count}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
