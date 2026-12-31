import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

/**
 * Buttons for the public site, each a thing from the counter (globals.css):
 * - pine / light: a cup that fills up on hover. Only for applying.
 * - ticket: an order ticket. Forms, small buttons and other main actions.
 * - outline: a biscuit that loses a bite. The second choice.
 *
 * Use the class builder on a <Link>, <a> or <button>; add <ButtonArrow /> as
 * the last child for the primary-CTA nudge.
 */
export const siteButton = cva(
  "group/btn inline-flex shrink-0 items-center justify-center gap-2 font-site font-medium whitespace-nowrap outline-none active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-clay/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        pine: "btn-cup bg-pine text-paper [--liquid:var(--liquid-clay)] [--on-liquid:var(--color-ink)]",
        /* The cup on pine / dark panels. */
        light:
          "btn-cup bg-paper text-pine [--liquid:var(--liquid-clay)] [--on-liquid:var(--color-ink)]",
        ticket: "btn-ticket text-paper [--ticket:var(--color-pine)]",
        "ticket-light": "btn-ticket text-pine [--ticket:var(--color-paper)]",
        outline: "btn-biscuit text-ink",
        ghost: "text-ink transition-colors duration-200 hover:bg-surface",
      },
      size: {
        sm: "h-9 px-5 text-[0.8125rem]",
        md: "h-11 px-5 text-[0.8125rem]",
        lg: "h-12 px-6 text-xs tracking-[0.14em] uppercase",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "pine", size: "md" },
  },
);

export type SiteButtonVariants = VariantProps<typeof siteButton>;

/** Arrow that slides right when its siteButton (or any group/btn) is hovered. */
export function ButtonArrow({ className }: { className?: string }) {
  return (
    <ArrowRightIcon
      aria-hidden
      className={cn(
        "size-3.5 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1",
        className,
      )}
    />
  );
}
