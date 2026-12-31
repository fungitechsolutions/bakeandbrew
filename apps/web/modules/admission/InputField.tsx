import { useId } from "react";
import { cn } from "@/lib/utils";
import {
  admissionErrorClass,
  admissionInputClass,
  admissionInputErrorBorder,
  admissionInputNormalBorder,
  admissionLabelClass,
} from "./admission-styles";

export function InputField({
  label,
  error,
  required,
  className,
  id,
  ...props
}: {
  label: string;
  error?: string;
  required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className={admissionLabelClass}>
        {label}
        {required ? <span className="ml-1 text-clay-deep">*</span> : null}
      </label>
        <input
          {...props}
          id={inputId}
          aria-invalid={error ? true : undefined}
          className={cn(
            admissionInputClass,
            error ? admissionInputErrorBorder : admissionInputNormalBorder,
            className,
          )}
        />
      {error ? (
        <p role="alert" className={admissionErrorClass}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
