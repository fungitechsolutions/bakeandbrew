import Link from "next/link";
import { siteInfo } from "@/utils/site-info";
import { ButtonArrow, siteButton } from "@/components/site/button";
import { cutouts } from "@/components/site/cutouts";
import { LiquidReveal } from "@/components/site/liquid-reveal";
import { CUP_SLOT_ID } from "./cup-slot";
import { ApplyButton } from "./ApplyButton";

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * The landing hero: "Brew." and "Bake." either side of a cup that turns into
 * a pie under the cursor (LiquidReveal). On large screens the cup then
 * travels down to the Barista course as you scroll. The copy animates with CSS so it
 * plays on first paint, before hydration.
 */
export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative isolate overflow-hidden bg-paper font-site"
    >
      <div className="container-page grid grid-cols-2 gap-x-4 pt-8 pb-14 lg:min-h-[calc(100svh-var(--header-h)-2.25rem)] lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-[auto_1fr_auto] lg:gap-x-0 lg:pt-10 lg:pb-12">
        <LiquidReveal
          base={cutouts.cup}
          reveal={cutouts.pie}
          label="A cappuccino with latte art that turns into a lattice pie"
          idle="drift"
          rings
          still="split"
          preload
          travelTo={CUP_SLOT_ID}
          canvasClassName="lg:fixed"
          className="col-span-2 row-start-3 -mt-5 w-[min(100%,26rem)] justify-self-center lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:w-[min(48vw,100svh-var(--header-h)-6rem,52rem)] lg:self-center"
        />

        {/* The three lines sit in different grid cells, still as one heading. */}
        <h1 id="home-heading" className="display contents text-ink">
          <span
            className="animate-rise relative row-start-2 text-[clamp(4rem,20vw,9rem)] lg:mt-0 lg:self-center lg:text-[clamp(6rem,10.5vw,11rem)]"
            style={rise(1)}
          >
            Brew.{" "}
          </span>
          <span
            className="animate-rise relative row-start-2 justify-self-end text-[clamp(4rem,20vw,9rem)] lg:col-start-3 lg:mt-0 lg:self-center lg:text-[clamp(6rem,10.5vw,11rem)]"
            style={rise(2)}
          >
            Bake.{" "}
          </span>
          <em
            className="animate-rise relative col-span-2 row-start-4 mt-2 text-[clamp(2.5rem,11vw,4rem)] lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:mt-0 lg:justify-self-end lg:text-[clamp(2.25rem,3.4vw,3.5rem)]"
            style={rise(3)}
          >
            Make it your craft.
          </em>
        </h1>

        <div
          className="animate-rise relative col-span-2 row-start-5 mt-5 space-y-6 lg:col-span-1 lg:col-start-1 lg:row-start-3 lg:mt-0 lg:max-w-xs lg:self-end"
          style={rise(4)}
        >
          <p className="max-w-md text-base leading-relaxed text-ink-muted">
            Practical training from working baristas and bakers.{" "}
            <span className="text-ink">
              Graduate job-ready, not just certified.
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <ApplyButton
              className={siteButton({ variant: "pine", size: "lg" })}
            >
              Apply for admission
              <ButtonArrow />
            </ApplyButton>
            <Link
              href="#programs"
              className="link-underline text-[0.8125rem] text-ink outline-none"
            >
              Explore courses
            </Link>
          </div>
        </div>

        {/* On desktop, kept clear of the floating WhatsApp button. */}
        <dl
          className="animate-rise relative col-span-2 row-start-6 mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-6 lg:col-span-1 lg:col-start-3 lg:row-start-3 lg:mt-0 lg:mb-12 lg:w-full lg:max-w-xs lg:self-end lg:justify-self-end"
          style={rise(5)}
        >
          {siteInfo.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1.5">
              <dt className="font-label text-[0.625rem] leading-snug tracking-[0.12em] text-ink-muted uppercase">
                {stat.label}
              </dt>
              <dd className="order-first font-display text-3xl leading-none text-ink">
                {stat.number}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
