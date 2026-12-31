import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { ADMISSION_STEPS } from "./admission-constants";

/** The steps as words. Finished ones lead back to their fields. */
export function AdmissionStepNav({
  currentStep,
  onStep,
}: {
  currentStep: number;
  onStep: (step: number) => void;
}) {
  return (
    <ol
      aria-label="Steps"
      className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-display text-xl leading-tight sm:gap-x-8 sm:text-3xl"
    >
      {ADMISSION_STEPS.map((label, idx) => {
        if (idx < currentStep) {
          return (
            <li key={label}>
              <button
                type="button"
                onClick={() => onStep(idx)}
                aria-label={`${label}, done. Go back to it`}
                className="link-underline inline-flex items-baseline gap-1.5 text-pine outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                {label}
                <Check
                  aria-hidden
                  className="size-3.5 text-clay-deep sm:size-4"
                  strokeWidth={2.5}
                />
              </button>
            </li>
          );
        }
        const active = idx === currentStep;
        return (
          <li
            key={label}
            aria-current={active ? "step" : undefined}
            className={cn(
              active
                ? "border-b-2 border-clay text-ink italic"
                : "text-ink-muted/70",
            )}
          >
            {label}
          </li>
        );
      })}
    </ol>
  );
}
