"use client";

import { useEffect } from "react";
import { WaveEdge } from "@/components/site/wave-edge";
import { useCoffeeFlood } from "@/store/useCoffeeFlood";
import { cn } from "@/lib/utils";

/** From the first drop until the coffee covers the screen. */
export const FLOOD_COVER_MS = 1750;
const DRAIN_MS = 1300;
/** Never leave someone behind the coffee if the next page doesn't come. */
const GIVE_UP_MS = 10_000;

function Coffee({ className }: { className: string }) {
  return (
    <div className={cn("absolute inset-x-0 -top-16 -bottom-16", className)}>
      <WaveEdge className="h-16 [&_svg]:[animation-duration:5s]" />
      <div className="-mt-px h-full bg-current" />
    </div>
  );
}

/**
 * Coffee pours from the cup (or the submit button) to the foot of the screen,
 * rises until it covers everything, and drains once the success page is up.
 * Lives in the admission layout, so it outlasts the change of page.
 */
export function CoffeeFlood() {
  const { source, draining, clear } = useCoffeeFlood();

  useEffect(() => {
    if (!source) return;
    const timer = setTimeout(clear, draining ? DRAIN_MS : GIVE_UP_MS);
    return () => clearTimeout(timer);
  }, [source, draining, clear]);

  useEffect(() => clear, [clear]);

  if (!source) return null;

  return (
    <div aria-hidden className="fixed inset-0 z-[100] overflow-clip">
      {!draining ? (
        <div
          className="absolute bottom-0 w-2.5 origin-top -translate-x-1/2 animate-[flood-pour_0.45s_0.35s_cubic-bezier(0.5,0,0.9,0.6)_both] rounded-t-full bg-clay"
          style={{ left: source.x, top: source.y }}
        />
      ) : null}
      <Coffee
        className={cn(
          "text-clay-deep",
          draining
            ? "animate-[flood-drain_1.2s_0.1s_cubic-bezier(0.6,0,0.3,1)_both]"
            : "animate-[flood-rise_0.9s_0.65s_cubic-bezier(0.6,0,0.3,1)_both]",
        )}
      />
      <Coffee
        className={cn(
          "text-clay",
          draining
            ? "animate-[flood-drain_1.2s_cubic-bezier(0.6,0,0.3,1)_both]"
            : "animate-[flood-rise_0.9s_0.8s_cubic-bezier(0.6,0,0.3,1)_both]",
        )}
      />
    </div>
  );
}
