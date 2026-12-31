import { useId } from "react";
import Image from "next/image";
import { courseCutouts } from "@/components/site/cutouts";
import { PenCircle } from "@/components/site/pen-circle";
import { cn } from "@/lib/utils";
import {
  admissionErrorClass,
  admissionHintClass,
  admissionLabelClass,
} from "./admission-styles";

/** The courses as the things they teach you to make; ring all that apply. */
export function MultiTileGroup({
  label,
  options,
  value,
  onChange,
  error,
  required,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string[];
  onChange: (v: string[]) => void;
  error?: string;
  required?: boolean;
}) {
  const labelId = useId();
  const toggle = (opt: string) => {
    onChange(
      value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt],
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <p id={labelId} className={admissionLabelClass}>
        {label}
        {required ? <span className="ml-1 text-clay-deep">*</span> : null}
        <span className={cn(admissionHintClass, "ml-2")}>
          Tap all that apply
        </span>
      </p>
      <div
        role="group"
        aria-labelledby={labelId}
        className="grid grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-8"
      >
        {options.map((o) => {
          const selected = value.includes(o.value);
          const cutout = courseCutouts[o.label.trim().toLowerCase()];
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={selected}
              onClick={() => toggle(o.value)}
              className="group/course min-w-0 text-center outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
            >
              <span className="relative block aspect-square">
                <span
                  className={cn(
                    "absolute inset-0 transition-[transform,opacity] duration-700 ease-out-expo group-hover/course:-rotate-6 group-hover/course:opacity-100 motion-reduce:transition-none",
                    selected ? "-rotate-6 scale-100" : "scale-90 opacity-75",
                  )}
                >
                  {cutout ? (
                    <Image
                      src={cutout.base}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 14rem, 30vw"
                      className="object-contain"
                    />
                  ) : (
                    // 8.33% in on each side is the cut-outs' circle.
                    <span className="absolute inset-[8.33%] grid place-items-center rounded-full bg-pine font-display text-6xl text-paper uppercase">
                      {o.label.trim().charAt(0)}
                    </span>
                  )}
                </span>
                <PenCircle
                  drawn={selected}
                  className="inset-[2%] size-[96%] -rotate-12"
                />
              </span>
              <span
                className={cn(
                  "mt-1 block font-display text-[1.375rem] leading-tight [overflow-wrap:anywhere] capitalize transition-colors duration-300 sm:text-4xl",
                  selected
                    ? "text-ink italic"
                    : error
                      ? "text-red-700"
                      : "text-ink-muted group-hover/course:text-ink",
                )}
              >
                {o.label}
              </span>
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
