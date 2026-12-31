import { useId } from "react";
import { PenCircle } from "@/components/site/pen-circle";
import { cn } from "@/lib/utils";
import {
  admissionErrorClass,
  admissionHintClass,
  admissionLabelClass,
} from "./admission-styles";

/** One choice out of a few words; the chosen one gets a pen ring. */
export function TileGroup({
  label,
  options,
  value,
  onChange,
  error,
  required,
}: {
  label: string;
  options: readonly { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
}) {
  const labelId = useId();

  return (
    <div className="flex flex-col gap-2">
      <p id={labelId} className={admissionLabelClass}>
        {label}
        {required ? <span className="ml-1 text-clay-deep">*</span> : null}
        <span className={cn(admissionHintClass, "ml-2")}>Pick one</span>
      </p>
      <div
        className="-ml-3 flex flex-wrap gap-x-2 gap-y-1 sm:gap-x-5"
        role="group"
        aria-labelledby={labelId}
      >
        {options.map((o) => {
          const selected = value === o.value;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(o.value)}
              className={cn(
                "relative px-3 py-1.5 font-display text-[1.75rem] leading-tight outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-clay sm:text-4xl",
                selected
                  ? "text-ink italic"
                  : error
                    ? "text-red-700 hover:text-ink"
                    : "text-ink-muted hover:text-ink",
              )}
            >
              {o.label}
              <PenCircle drawn={selected} className="inset-0 size-full" />
            </button>
          );
        })}
      </div>
      {error ? (
        <p role="alert" className={admissionErrorClass}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
