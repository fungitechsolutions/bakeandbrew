import { useId } from "react";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react/ssr";
import { siteButton } from "@/components/site/button";
import { cn } from "@/lib/utils";

/** How long the plane is in the air, for whoever swaps the form out after it. */
export const FLIGHT_MS = 1900;

// From the icon's centre: one loop, then up and away. It sets off the way the
// resting icon points, so nothing turns at take-off.
const FLIGHT =
  "M0 0 C28 -28 70 -30 100 -58 C124 -84 96 -118 68 -104 C40 -88 62 -46 110 -62 C176 -86 220 -170 270 -290";

const LABELS = { idle: "Send inquiry", sending: "Sending…", sent: "Sent" };

/**
 * The inquiry form's submit button. Its paper plane trembles while the message
 * is being sent and flies off with it once it has gone through.
 */
export function SendButton({
  status,
  className,
}: {
  status: keyof typeof LABELS;
  className?: string;
}) {
  const maskId = useId();
  const sent = status === "sent";

  return (
    <button
      type="submit"
      disabled={status !== "idle"}
      className={cn(
        siteButton({ variant: "ticket", size: "lg" }),
        "relative disabled:opacity-100",
        className,
      )}
    >
      {/* Stacked, so the button keeps its width as the words change. */}
      <span className="grid">
        {Object.entries(LABELS).map(([key, label]) => (
          <span
            key={key}
            aria-hidden={key !== status}
            className={cn(
              "col-start-1 row-start-1 transition-[opacity,translate] duration-400 ease-out-expo motion-reduce:transition-none",
              key === status ? "opacity-100" : "translate-y-1.5 opacity-0",
            )}
          >
            {label}
          </span>
        ))}
      </span>
      <span aria-hidden className="relative size-4">
        {sent ? (
          <svg
            className="pointer-events-none absolute top-1/2 left-1/2 z-10 size-px overflow-visible text-clay"
            fill="none"
          >
            {/* The dashes can't be drawn in themselves, so a solid copy of the
                line uncovers them. */}
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="-20"
              y="-320"
              width="320"
              height="360"
            >
              <path
                d={FLIGHT}
                pathLength={1}
                stroke="white"
                strokeWidth="6"
                strokeDasharray="1"
                className="animate-[plane-trail_1.8s_cubic-bezier(0.5,0,0.8,0.7)_both]"
              />
            </mask>
            <path
              d={FLIGHT}
              mask={`url(#${maskId})`}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="2 7"
              strokeLinecap="round"
            />
          </svg>
        ) : null}
        <span
          className={cn(
            "absolute inset-0 transition-colors duration-300",
            status === "sending" &&
              "animate-[plane-ready_0.5s_ease-in-out_infinite_alternate] motion-reduce:animate-none",
            // The icon's nose points up and to the right, 45deg off the path.
            sent &&
              "inset-auto top-1/2 left-1/2 z-10 size-4 text-clay [offset-anchor:center] [offset-rotate:auto_45deg] animate-[plane-flight_1.8s_cubic-bezier(0.5,0,0.8,0.7)_both]",
          )}
          style={sent ? { offsetPath: `path("${FLIGHT}")` } : undefined}
        >
          <PaperPlaneTiltIcon
            weight={sent ? "fill" : "light"}
            className={cn(
              "size-4",
              status === "idle" &&
                "transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
            )}
          />
        </span>
      </span>
    </button>
  );
}
