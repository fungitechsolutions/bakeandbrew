"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";
import { InstructorProfileDrawer } from "@/components/courses/InstructorProfileDrawer";
import { Instructor, mentors } from "@/utils/mock";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";

/**
 * The mentors as a list of names. On desktop one large portrait beside it
 * follows the hovered or focused name; on small screens each row carries its
 * own portrait.
 */
export default function Mentors() {
  const [selected, setSelected] = useState<Instructor | null>(null);
  const [active, setActive] = useState(0);

  return (
    <section
      id="mentors"
      aria-labelledby="mentors-heading"
      className="container-page py-20 font-site sm:py-28"
    >
      <Reveal>
        <SectionHeading
          id="mentors-heading"
          title={
            <>
              Learn from <em>working professionals.</em>
            </>
          }
        />
      </Reveal>

      <Reveal
        delay={0.1}
        className="grid items-center gap-16 lg:grid-cols-[1fr_minmax(0,25rem)]"
      >
        <ul className="border-b border-hairline">
          {mentors.map((mentor, i) => (
            <li
              key={mentor.name}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative flex items-center gap-5 border-t border-hairline py-5 lg:py-7"
            >
              {mentor.image ? (
                <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-surface lg:hidden">
                  <Image
                    src={mentor.image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
              ) : null}
              <div className="min-w-0 flex-1 transition-transform duration-500 ease-out-expo lg:group-hover:translate-x-3">
                <h3
                  className={cn(
                    "font-display text-[1.75rem] leading-[1.05] tracking-[-0.01em] text-ink transition-opacity duration-300 sm:text-4xl lg:text-5xl xl:text-6xl",
                    i !== active && "lg:opacity-55",
                  )}
                >
                  {mentor.hasProfileCard ? (
                    // Stretched over the row, so all of it opens the profile.
                    <button
                      type="button"
                      onClick={() => setSelected(mentor)}
                      className="text-left outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-clay focus-visible:after:ring-inset"
                    >
                      {mentor.name}
                      <span className="sr-only">, view profile</span>
                    </button>
                  ) : (
                    mentor.name
                  )}
                </h3>
                <p className="mt-2 text-[0.8125rem] leading-snug text-ink-muted">
                  {mentor.title} · {mentor.yearsExp} yrs experience
                </p>
              </div>
              {mentor.hasProfileCard ? (
                <ArrowUpRightIcon
                  aria-hidden
                  weight="light"
                  className="size-6 shrink-0 text-ink"
                />
              ) : null}
            </li>
          ))}
        </ul>

        <div
          aria-hidden
          className="relative hidden aspect-[4/5] overflow-hidden bg-surface lg:block"
        >
          {mentors.map((mentor, i) =>
            mentor.image ? (
              <Image
                key={mentor.name}
                src={mentor.image}
                alt=""
                fill
                sizes="25rem"
                className={cn(
                  "object-cover object-top transition-[opacity,scale] duration-700 ease-out-expo motion-reduce:transition-none",
                  i === active ? "scale-100 opacity-100" : "scale-105 opacity-0",
                )}
              />
            ) : null,
          )}
        </div>
      </Reveal>

      {selected ? (
        <InstructorProfileDrawer
          instructor={selected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}
