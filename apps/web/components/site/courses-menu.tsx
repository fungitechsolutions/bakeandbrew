"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { listedCourses } from "@/utils/mock";
import { cn } from "@/lib/utils";
import { courseCutouts } from "./cutouts";

/**
 * The header's Courses link with a panel of the courses under it. The link
 * still goes to /courses; the panel opens on hover or keyboard focus and
 * hangs from the header, so the header has to be positioned.
 */
export function CoursesMenu({
  href,
  label,
  current,
  className,
}: {
  href: string;
  label: string;
  current: boolean;
  /** Classes of the link itself. */
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const set = (next: boolean, delay = 0) => {
    clearTimeout(timer.current);
    if (delay) timer.current = setTimeout(() => setOpen(next), delay);
    else setOpen(next);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  // Have the pictures ready, or they pop in halfway through the first opening.
  // Phones never show the panel, so they don't load them.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 64rem)").matches) return;
    for (const { slug } of listedCourses) {
      const src = courseCutouts[slug]?.base;
      if (src) new window.Image().src = src;
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div
      onPointerEnter={(e) => {
        // A tap goes straight to /courses. The short wait keeps the panel shut
        // when the cursor only passes over the link.
        if (e.pointerType === "mouse") set(true, 90);
      }}
      onPointerLeave={() => {
        // Long enough to cut the corner on the way to the panel.
        set(false, 220);
      }}
      onFocus={(e) => {
        // Not for a click, which would reopen it while the page changes.
        if (e.target.matches(":focus-visible")) set(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <Link
        href={href}
        onClick={() => set(false)}
        aria-current={current ? "page" : undefined}
        aria-expanded={open}
        aria-controls={panelId}
        className={className}
      >
        {label}
      </Link>

      <div
        id={panelId}
        className={cn(
          // Unrolls from under the header; the courses follow a beat later.
          "absolute inset-x-0 top-full border-b border-hairline bg-paper transition-[clip-path,visibility] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
          open
            ? "visible duration-600 [clip-path:inset(0_0_0_0)]"
            : "invisible duration-450 [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <ul className="container-page grid grid-cols-3 gap-8 py-8">
          {listedCourses.map((course, i) => {
            const cutout = courseCutouts[course.slug];
            return (
              <li
                key={course.slug}
                className={cn(
                  "transition-[opacity,translate] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
                  open
                    ? "translate-y-0 opacity-100 duration-700"
                    : "-translate-y-4 opacity-0 duration-300",
                )}
                style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
              >
                <Link
                  href={`/courses/${course.slug}`}
                  onClick={() => set(false)}
                  className="group flex items-center gap-5 outline-none focus-visible:ring-2 focus-visible:ring-clay"
                >
                  {cutout ? (
                    <Image
                      src={cutout.base}
                      alt=""
                      width={720}
                      height={720}
                      unoptimized
                      className="w-32 shrink-0 transition-transform duration-700 ease-out-expo group-hover:rotate-12 motion-reduce:transition-none"
                    />
                  ) : null}
                  <span>
                    <span className="block font-display text-4xl leading-none text-ink">
                      {course.name}
                    </span>
                    <span className="mt-2 block text-[0.875rem] text-ink-muted">
                      {course.tagline}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
