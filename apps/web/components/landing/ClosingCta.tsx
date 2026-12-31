import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ButtonArrow, siteButton } from "@/components/site/button";
import { cutouts } from "@/components/site/cutouts";
import { cn } from "@/lib/utils";
import { ApplyButton } from "./ApplyButton";

const floats = [
  {
    href: "/courses/bakery",
    label: "Bakery course",
    src: cutouts.pie,
    className: "-mr-[5%] w-[36%] translate-y-[34%] [--turn:-9deg] sm:w-[27%]",
    delay: "-2.1s",
  },
  {
    href: "/courses/barista",
    label: "Barista course",
    src: cutouts.cup,
    className: "z-[1] w-[46%] translate-y-[22%] [--turn:7deg] sm:w-[34%]",
    delay: "0s",
  },
  {
    href: "/courses/bartending",
    label: "Bartending course",
    src: cutouts.cocktail,
    className: "-ml-[5%] w-[34%] translate-y-[38%] [--turn:11deg] sm:w-[25%]",
    delay: "-3.6s",
  },
];

/** The last call before the footer, whose wave the three courses float in. */
export default function ClosingCta({
  secondary = { href: "#programs", label: "Explore courses" },
  applyHref,
}: {
  /** The quiet link beside the Apply button. */
  secondary?: { href: string; label: string };
  /**
   * Make Apply a plain link here instead of the landing page's
   * signed-in-student check (the course pages link straight to it).
   */
  applyHref?: string;
}) {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      // clip, not hidden: a hidden box still scrolls when a link inside is focused.
      className="overflow-clip border-t border-hairline bg-paper pt-20 font-site sm:pt-28"
    >
      <Reveal className="container-page text-center">
        <h2
          id="closing-cta-heading"
          className="display text-[clamp(3.75rem,13vw,12rem)] text-ink"
        >
          Your craft <em>starts here.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-ink-muted">
          Admissions are open. Small cohorts, working mentors and commercial
          equipment from day one.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          {applyHref ? (
            <Link
              href={applyHref}
              className={siteButton({ variant: "pine", size: "lg" })}
            >
              Apply for admission
              <ButtonArrow />
            </Link>
          ) : (
            <ApplyButton
              className={siteButton({ variant: "pine", size: "lg" })}
            >
              Apply for admission
              <ButtonArrow />
            </ApplyButton>
          )}
          <Link
            href={secondary.href}
            className="link-underline text-[0.8125rem] text-ink outline-none"
          >
            {secondary.label}
          </Link>
        </div>
      </Reveal>

      <div className="mx-auto mt-6 flex max-w-[1440px] items-end justify-center sm:-mt-4">
        {floats.map((float) => (
          <Link
            key={float.href}
            href={float.href}
            aria-label={float.label}
            className={cn(
              "group relative rounded-full outline-none focus-visible:ring-2 focus-visible:ring-clay",
              float.className,
            )}
          >
            <span className="block transition-transform duration-700 ease-out-expo group-hover:-translate-y-[7%] motion-reduce:transition-none">
              <Image
                src={float.src}
                alt=""
                width={720}
                height={720}
                unoptimized
                className="w-full animate-[float_7s_ease-in-out_infinite] motion-reduce:animate-none motion-reduce:[rotate:var(--turn)]"
                style={{ animationDelay: float.delay }}
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
