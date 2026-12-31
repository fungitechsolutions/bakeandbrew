import { cutouts } from "@/components/site/cutouts";
import { LiquidReveal } from "@/components/site/liquid-reveal";
import { RisingWords } from "@/components/site/rising-words";
import { siteInfo } from "@/utils/site-info";

const HIGHLIGHTS = [
  {
    title: "4 simple steps",
    body: "Personal info, guardian, course choice, then review.",
  },
  {
    title: "About 5 minutes",
    body: "Save progress by going back anytime before you submit.",
  },
  {
    title: "We respond fast",
    body: "Our team reaches out within 24–48 hours of your application.",
  },
] as const;

export function AdmissionHero() {
  return (
    <header className="relative isolate mb-14 lg:mb-20">
      <div className="grid gap-x-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center">
        <div>
          <h1 className="display text-[clamp(4rem,13vw,11.5rem)] text-ink">
            <RisingWords>Apply to</RisingWords>{" "}
            <em>
              <RisingWords from={2}>Brew &amp; Bake.</RisingWords>
            </em>
          </h1>
          <p
            className="animate-rise mt-7 max-w-xl text-base leading-relaxed text-ink-muted"
            style={{ "--i": 6 } as React.CSSProperties}
          >
            Take the first step toward hands-on training in barista, bakery, and
            hospitality. Fill out the form below — it only takes a few minutes
            and there is no commitment until we confirm your enrollment.
          </p>
          <p
            className="animate-rise mt-4 max-w-xl text-base leading-relaxed text-ink-muted"
            style={{ "--i": 7 } as React.CSSProperties}
          >
            Need help choosing a program or batch? Call or message us first on{" "}
            <a
              href={`tel:${siteInfo.contact.phone.replace(/\s/g, "")}`}
              className="whitespace-nowrap text-ink tabular-nums underline decoration-clay underline-offset-4 outline-none hover:decoration-ink focus-visible:ring-2 focus-visible:ring-clay"
            >
              {siteInfo.contact.phone}
            </a>
            .
          </p>
        </div>

        <LiquidReveal
          base={cutouts.cocktail}
          reveal={cutouts.oranges}
          label="A cocktail with a slice of orange"
          idle="drift"
          still="split"
          preload
          canvasClassName="-inset-[10%] size-[120%]"
          className="row-start-1 w-44 justify-self-end max-lg:-mb-6 lg:col-start-2 lg:w-full"
        />
      </div>

      <ul className="relative mt-12 grid gap-x-10 gap-y-7 sm:grid-cols-3">
        {HIGHLIGHTS.map(({ title, body }) => (
          <li key={title}>
            <p className="font-display text-3xl leading-tight text-ink">
              {title}
            </p>
            <p className="mt-1.5 max-w-xs text-[0.875rem] leading-relaxed text-ink-muted">
              {body}
            </p>
          </li>
        ))}
      </ul>
    </header>
  );
}
