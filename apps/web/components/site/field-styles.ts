/** Form fields on the public site: large serif text on a single line. */
export const fieldClass =
  "w-full rounded-none border-0 border-b bg-transparent px-0 font-display text-[1.625rem] leading-snug text-ink outline-none transition-[border-color] duration-300 placeholder:text-ink-muted/50 sm:text-[1.875rem]";

export const fieldLabelClass =
  "block font-site text-[0.8125rem] text-ink-muted";

export function fieldBorder(hasError: boolean) {
  return hasError
    ? "border-red-600 focus:border-red-700"
    : "border-ink/25 hover:border-ink/50 focus:border-ink";
}
