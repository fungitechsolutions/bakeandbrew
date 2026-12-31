"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { ArrowButton } from "@/components/site/arrow-button";

type Testimonial = {
  name: string;
  role: string;
  company?: string;
  quote: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "I joined with zero café experience. Within weeks I was dialing in espresso, steaming milk properly, and pouring basic latte art. The trainers work in real cafés, so everything they teach actually applies on the bar.",
    name: "Srijana Thapa",
    role: "Barista",
    company: "Café Kalika, Butwal",
  },
  {
    quote:
      "The bakery course is fully hands-on — mixing, proofing, shaping, and baking every day. I left confident enough to handle production shifts at a local bakery, not just follow recipes from a book.",
    name: "Anjali Gurung",
    role: "Bakery Trainee",
    company: "Sweet Crust Bakery",
  },
  {
    quote:
      "Small batch sizes made a huge difference. I got repeated practice on commercial machines and direct feedback every session. That is hard to find at bigger institutes.",
    name: "Nabin Adhikari",
    role: "Head Barista",
    company: "Bhairahawa",
  },
  {
    quote:
      "Bartending training covered build, stir, and shake techniques along with bar hygiene and service flow. The mock bar setup feels close to a real shift behind the counter.",
    name: "Rajan KC",
    role: "Bartender",
    company: "Hotel Siddhartha",
  },
  {
    quote:
      "Pastry and bread modules were well structured — from laminated dough to cake finishing. Instructors corrected my technique on the spot, which helped me improve much faster.",
    name: "Sunita Poudel",
    role: "Pastry Assistant",
    company: "Butwal",
  },
  {
    quote:
      "After completing barista training, the academy helped me connect with a café opening in Kalikanagar. I was working within a few weeks of graduation.",
    name: "Bikash Sharma",
    role: "Barista",
    company: "Bean & Leaf Café",
  },
  {
    quote:
      "I came from Bardaghat for the combined barista and bakery program. The schedule was manageable, the environment was friendly, and the skills I gained were immediately useful at work.",
    name: "Menuka Rana",
    role: "Café Team Member",
    company: "Bardaghat",
  },
  {
    quote:
      "What stood out was the focus on professional habits — cleanliness, speed, and customer service — not just making coffee look good. That mindset helped me in my hotel interview.",
    name: "Ashish Bhandari",
    role: "Hospitality Graduate",
    company: "Pokhara",
  },
  {
    quote:
      "The training labs mirror real kitchen and bar conditions. I never felt like I was only watching demos — we were practicing, correcting mistakes, and building muscle memory every class.",
    name: "Pramila Chaudhary",
    role: "Barista Graduate",
    company: "Tansen",
  },
];

/**
 * One large pull quote at a time. Every quote sits in the same grid cell,
 * so the block keeps the height of the longest one and nothing below it
 * jumps when the quote changes.
 */
export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const go = (next: number) => setIndex((next + count) % count);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="container-page py-20 text-center font-site sm:py-28"
    >
      <Reveal>
        <h2 id="testimonials-heading" className="sr-only">
          In their own words
        </h2>

        <div className="mx-auto grid max-w-5xl">
          {testimonials.map((t, i) => {
            const active = i === index;
            return (
              <figure
                key={t.name}
                aria-hidden={!active}
                className={cn(
                  "col-start-1 row-start-1 self-center transition-[opacity,transform,visibility] duration-700 ease-out-expo motion-reduce:transition-none",
                  active
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-3 opacity-0",
                )}
              >
                <blockquote className="font-display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.12] tracking-[-0.01em] text-balance text-ink">
                  <p>&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-7 text-[0.875rem] text-ink-muted">
                  <cite className="font-medium text-ink not-italic">
                    {t.name}
                  </cite>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          <ArrowButton
            direction="previous"
            onClick={() => go(index - 1)}
            aria-label="Previous testimonial"
          />
          <p className="font-display text-2xl text-ink tabular-nums">
            {index + 1}
            <span className="mx-1.5 text-ink-muted">/</span>
            <span className="text-ink-muted">{count}</span>
          </p>
          <ArrowButton
            direction="next"
            onClick={() => go(index + 1)}
            aria-label="Next testimonial"
          />
        </div>
        <p className="sr-only" aria-live="polite">
          Testimonial {index + 1} of {count}, from {testimonials[index].name}
        </p>
      </Reveal>
    </section>
  );
}
