"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { siteInfo } from "@/utils/site-info";
import { Reveal } from "@/components/motion/reveal";
import { ArrowButton } from "@/components/site/arrow-button";
import { useRail } from "@/components/site/use-rail";

const photos = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop",
    title: "Espresso & Extraction",
    category: "Barista",
    caption: "Dialing in grind, dose, and yield on commercial machines.",
    alt: "Espresso and extraction training at Brew & Bake Academy Butwal",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=1200&auto=format&fit=crop",
    title: "Latte Art Practice",
    category: "Barista",
    caption: "Milk texturing and free-pour techniques in the training lab.",
    alt: "Barista latte art training at Brew & Bake Academy Butwal",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1200&auto=format&fit=crop",
    title: "Artisan Bread Making",
    category: "Bakery",
    caption: "From mixing and fermentation to shaping and bake-off.",
    alt: "Bakery class students learning bread making in Rupandehi",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop",
    title: "Pastry & Viennoiserie",
    category: "Bakery",
    caption: "Laminating, piping, and finishing in the pastry kitchen.",
    alt: "Pastry and viennoiserie training at Brew & Bake Academy Butwal",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200&auto=format&fit=crop",
    title: "Classic Cocktails",
    category: "Bartending",
    caption: "Build, stir, shake — fundamentals behind every great drink.",
    alt: "Bartending and cocktail training at Brew & Bake Academy Butwal",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1200&auto=format&fit=crop",
    title: "Hands-On Kitchen Labs",
    category: "Training",
    caption: "Small cohorts mean more practice time and direct feedback.",
    alt: "Hands-on hospitality training lab at Brew & Bake Academy, Rupandehi",
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
    title: "Café Workflow",
    category: "Barista",
    caption: "Service flow, hygiene, and speed behind a busy bar.",
    alt: "Café workflow and barista service training in Butwal",
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=1200&auto=format&fit=crop",
    title: "Plating & Presentation",
    category: "Bakery",
    caption: "Finishing skills that translate straight to the shop floor.",
    alt: "Bakery plating and presentation class at Brew & Bake Academy Butwal",
  },
] as const;

/** What a class is like: a short story, then a film strip of photos. */
export default function Gallery() {
  const { ref, edges, progress, scroll } = useRail<HTMLUListElement>();

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="overflow-hidden border-t border-hairline bg-surface py-20 font-site sm:py-28"
    >
      <Reveal className="container-page grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2
          id="gallery-heading"
          className="display text-6xl text-ink sm:text-8xl lg:col-span-7 lg:text-9xl"
        >
          Learn it by <em>doing it.</em>
        </h2>
        <p className="max-w-md text-[0.9375rem] leading-relaxed text-ink-muted lg:col-span-4 lg:col-start-9">
          {`Every session at ${siteInfo.company.shortName} happens on the same commercial machines, ovens and bar stations you'll use at work, with a mentor beside you correcting technique as you go. Find us in ${siteInfo.contact.address}.`}
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-12 sm:mt-16">
        <ul
          ref={ref}
          tabIndex={0}
          aria-label="Training photos"
          className="scrollbar-hidden flex snap-x scroll-px-4 items-start gap-4 overflow-x-auto px-4 outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-inset sm:scroll-px-6 sm:gap-6 sm:px-6 lg:scroll-px-10 lg:px-10"
        >
          {photos.map((photo, i) => (
            <li
              key={photo.id}
              className={cn(
                "shrink-0 snap-start",
                // Uneven sizes, so it reads as a strip and not a grid.
                i % 2 === 0
                  ? "w-[70vw] sm:w-[24rem] lg:w-[30rem]"
                  : "mt-10 w-[54vw] sm:mt-16 sm:w-[17rem] lg:w-[21rem]",
              )}
            >
              <figure>
                <div
                  className={cn(
                    "relative overflow-hidden bg-hairline",
                    i % 2 === 0 ? "aspect-[5/4]" : "aspect-[4/5]",
                  )}
                >
                  <Image
                    src={photo.url}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 30rem, (min-width: 640px) 24rem, 70vw"
                    className="object-cover"
                    draggable={false}
                  />
                </div>
                <figcaption className="mt-3">
                  <span className="block font-display text-2xl leading-tight text-ink">
                    {photo.title}
                  </span>
                  <span className="mt-1 block max-w-xs text-[0.8125rem] leading-relaxed text-ink-muted">
                    {photo.caption}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="container-page mt-10 flex items-center gap-6">
        <div aria-hidden className="relative h-px flex-1 bg-hairline">
          <div
            className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-300"
            style={{ width: `${Math.max(progress, 0.08) * 100}%` }}
          />
        </div>
        <div className="flex gap-1">
          <ArrowButton
            direction="previous"
            onClick={() => scroll(-1)}
            disabled={edges.start}
            aria-label="Scroll photos back"
          />
          <ArrowButton
            direction="next"
            onClick={() => scroll(1)}
            disabled={edges.end}
            aria-label="Scroll photos forward"
          />
        </div>
      </div>
    </section>
  );
}
