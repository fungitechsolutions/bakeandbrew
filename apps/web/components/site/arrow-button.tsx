import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Previous / next as a bare line arrow that stretches on hover. */
export function ArrowButton({
  direction,
  className,
  ...props
}: { direction: "previous" | "next" } & Omit<
  ComponentProps<"button">,
  "children" | "type"
>) {
  return (
    <button
      type="button"
      className={cn(
        "group/arrow flex h-11 w-20 items-center text-ink outline-none transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-clay disabled:pointer-events-none disabled:opacity-25",
        direction === "previous" && "rotate-180",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="relative block h-px w-12 bg-current transition-[width] duration-500 ease-out-expo group-hover/arrow:w-full motion-reduce:transition-none"
      >
        <span className="absolute top-1/2 right-0 size-2.5 -translate-y-1/2 rotate-45 border-t border-r border-current" />
      </span>
    </button>
  );
}
