import { siteButton } from "@/components/site/button";
import { fieldClass, fieldLabelClass } from "@/components/site/field-styles";

export const admissionLabelClass = fieldLabelClass;

export const admissionHintClass = "font-site text-[0.75rem] text-ink-muted";

export const admissionErrorClass = "font-site text-[0.75rem] text-red-700";

export const admissionInputClass = `${fieldClass} py-2 focus:border-ink disabled:cursor-not-allowed disabled:text-ink-muted`;

export const admissionBoxInputClass = admissionInputClass;

export const admissionInputNormalBorder = "border-ink/25 hover:border-ink/50";

export const admissionInputErrorBorder =
  "border-red-600 hover:border-red-600 focus:border-red-700";

/** The form beside the ticket; below lg the ticket goes on top. */
export const admissionWizardShellClass =
  "grid gap-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-20 xl:gap-28";

export const admissionPrimaryBtnClass = siteButton({
  variant: "ticket",
  size: "lg",
});

export const admissionSecondaryBtnClass = siteButton({
  variant: "outline",
  size: "lg",
});

export const admissionCalloutClass =
  "border-l-2 border-clay bg-surface px-4 py-3.5 font-site text-[0.875rem] leading-relaxed text-ink-muted";

export const admissionPhotoDropClass =
  "group/photo mt-2 flex w-fit cursor-pointer items-center gap-5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-clay has-[:focus-visible]:ring-offset-4 has-[:focus-visible]:ring-offset-paper";
