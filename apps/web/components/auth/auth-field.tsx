import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import {
  fieldBorder,
  fieldClass,
  fieldLabelClass,
} from "@/components/site/field-styles";

/** A label over a large underline input, with an optional hint. */
export function AuthField({
  id,
  label,
  error,
  hint,
  className,
  ...props
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
} & ComponentProps<"input">) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={cn("space-y-1", className)}>
      <label
        htmlFor={id}
        className={fieldLabelClass}
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          fieldClass,
          "py-2",
          fieldBorder(!!error),
        )}
        {...props}
      />
      {error ? (
        // key: a new message replays the entrance.
        <p
          key={error}
          id={`${id}-error`}
          role="alert"
          className="animate-rise text-[0.75rem] text-red-700"
        >
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[0.75rem] text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
