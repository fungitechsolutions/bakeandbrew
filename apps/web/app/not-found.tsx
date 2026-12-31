import Link from "next/link";
import { ErrorPageShell } from "@/components/error-page-shell";
import { ButtonArrow, siteButton } from "@/components/site/button";
import { cutouts } from "@/components/site/cutouts";
import { LiquidReveal } from "@/components/site/liquid-reveal";

export default function NotFound() {
  return (
    <ErrorPageShell
      mark={
        <div
          role="img"
          aria-label="404"
          className="mb-8 flex items-center font-display text-[clamp(9rem,min(24vw,34svh),20rem)] leading-[0.8] tracking-[-0.04em]"
        >
          <span aria-hidden>4</span>
          <LiquidReveal
            base={cutouts.pie}
            reveal={cutouts.berries}
            label=""
            idle="drift"
            still="split"
            preload
            className="-mx-[0.03em] w-[0.82em] shrink-0"
          />
          <span aria-hidden>4</span>
        </div>
      }
      title={
        <>
          This page has <em>wandered off.</em>
        </>
      }
      description="The link may be broken, or the page may have moved. Head back home or send us a message — we're happy to help."
      actions={
        <>
          <Link
            href="/"
            className={siteButton({ variant: "ticket", size: "lg" })}
          >
            Back to home
            <ButtonArrow />
          </Link>
          <Link
            href="/#inquiry"
            className={siteButton({ variant: "outline", size: "lg" })}
          >
            Contact us
          </Link>
        </>
      }
    />
  );
}
