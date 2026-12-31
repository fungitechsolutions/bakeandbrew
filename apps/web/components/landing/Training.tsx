"use client";

import { useRef } from "react";
import { useScroll } from "motion/react";
import { siteInfo } from "@/utils/site-info";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { FillingCup } from "@/components/site/filling-cup";
import { SectionHeading } from "@/components/site/section-heading";

const features = [
  {
    title: "Industry-ready training",
    description: "Built around real café, bakery and bar workflows.",
  },
  {
    title: "Career-focused skills",
    description: "What employers look for, from technique to conduct.",
  },
  {
    title: "Mentorship & support",
    description: "Working professionals guide you at every stage.",
  },
  {
    title: "Hands-on labs",
    description: "Equipped like a professional kitchen and bar.",
  },
  {
    title: "Small class sizes",
    description: "More practice time and direct feedback.",
  },
  {
    title: "Clear admissions path",
    description: "Transparent from first inquiry to enrollment.",
  },
];

const steps = [
  {
    title: "Send an inquiry",
    description:
      "Fill out our inquiry form with your details and questions. Our team will respond within 24 hours.",
  },
  {
    title: "Submit your application",
    description:
      "Complete the online admission form with your details and preferred training program.",
  },
  {
    title: "Admissions review",
    description:
      "Our admissions team reviews your application and confirms the next steps.",
  },
  {
    title: "Welcome aboard",
    description:
      "Once approved, receive your confirmation and begin your training journey with us.",
  },
];

/** Why train here, then how to enrol, with a cup that fills step by step. */
export default function Training() {
  return (
    <div className="bg-pine font-site text-paper">
      <section
        id="why-us"
        aria-labelledby="why-us-heading"
        className="container-page pt-20 pb-16 sm:pt-28 sm:pb-20"
      >
        <Reveal>
          <SectionHeading
            id="why-us-heading"
            tone="light"
            title={
              <>
                Training that builds <em>real skills.</em>
              </>
            }
            description={`At ${siteInfo.company.shortName}, we don't just run classes — we prepare you for a career in hospitality.`}
          />
        </Reveal>
        <Stagger className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <h3 className="font-display text-3xl leading-tight">
                {feature.title}
              </h3>
              <p className="mt-1.5 max-w-xs text-[0.875rem] leading-relaxed text-paper/70">
                {feature.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Process />
    </div>
  );
}

function Process() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 0.75", "end 0.65"],
  });

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="container-page grid gap-x-16 border-t border-white/15 py-20 sm:py-28 lg:grid-cols-12"
    >
      <div className="lg:col-span-6">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
          <h2
            id="how-it-works-heading"
            className="display text-[2.75rem] sm:text-6xl lg:text-7xl"
          >
            How enrollment <em>works.</em>
          </h2>
          <FillingCup
            progress={scrollYProgress}
            className="mt-8 w-40 text-paper sm:w-52 lg:mt-12 lg:w-[26rem]"
          />
        </div>
      </div>

      <ol ref={list} className="mt-8 lg:col-span-6 lg:mt-0">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="border-t border-white/15 py-9 first:border-t-0 lg:py-14 lg:first:pt-0"
          >
            <Reveal className="grid grid-cols-[3.5rem_1fr] items-baseline sm:grid-cols-[5rem_1fr]">
              <span
                aria-hidden
                className="font-display text-5xl text-clay sm:text-6xl"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-4xl leading-tight sm:text-5xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-paper/70">
                  {step.description}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
