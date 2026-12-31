import { cn } from "@/lib/utils";

/** A slow liquid surface; colour it with text-*. Two periods, so it loops. */
export function WaveEdge({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none overflow-hidden", className)}
    >
      <svg
        viewBox="0 0 2400 60"
        preserveAspectRatio="none"
        className="h-full w-[200%] animate-[marquee_22s_linear_infinite] fill-current motion-reduce:animate-none"
      >
        <path d="M0 30 Q150 -10 300 30 T600 30 T900 30 T1200 30 T1500 30 T1800 30 T2100 30 T2400 30 V61 H0 Z" />
      </svg>
    </div>
  );
}
