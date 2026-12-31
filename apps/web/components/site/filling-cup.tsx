"use client";

import { useId } from "react";
import { m, useSpring, useTransform, type MotionValue } from "motion/react";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";

const CUP = "M30 50 H230 C230 128 200 180 130 180 S30 128 30 50 Z";

/**
 * A line-drawn cup whose coffee rises with `progress` (0..1, or up to 1.15 to
 * fill it to the brim). Its lines take the text colour.
 */
export function FillingCup({
  progress,
  steaming = false,
  className,
}: {
  progress: MotionValue<number>;
  /** Keep the steam moving. */
  steaming?: boolean;
  className?: string;
}) {
  const clip = useId();
  // Scroll-linked styles aren't covered by MotionConfig's reducedMotion, so
  // show the full cup here explicitly.
  const reduceMotion = usePrefersReducedMotion(false);
  const eased = useSpring(progress, { stiffness: 90, damping: 24 });
  const level = useTransform(eased, [0, 1, 1.15], [122, 0, -13]);
  const steam = useTransform(eased, [0.75, 1], [0, 1]);

  return (
    <svg
      aria-hidden
      viewBox="0 0 300 220"
      fill="none"
      className={className}
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <clipPath id={clip}>
        <path d={CUP} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <m.g style={{ y: reduceMotion ? 0 : level }}>
          {/* Two wave lengths wider than the cup, so it can slide by one. */}
          <path
            className="animate-[liquid-wave_5s_linear_infinite] fill-clay motion-reduce:animate-none"
            d="M-200 66 q25 -8 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V200 H-200 Z"
          />
        </m.g>
      </g>
      <g className="stroke-current">
        <path d={CUP} />
        <path d="M229 68 C276 60 276 128 214 130" />
        <path d="M20 200 H240" />
        <m.g style={{ opacity: reduceMotion ? 1 : steam }}>
          <path
            className={
              steaming
                ? "animate-[steam_1.4s_ease-in-out_infinite] motion-reduce:animate-none"
                : undefined
            }
            d="M100 34 c-8 -9 8 -15 0 -26 M130 34 c-8 -9 8 -15 0 -26 M160 34 c-8 -9 8 -15 0 -26"
          />
        </m.g>
      </g>
    </svg>
  );
}
