"use client";

import Link from "next/link";
import { ArrowClockwiseIcon, ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { CoursesList } from "@repo/types";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import { cn } from "@/lib/utils";
import { listedCourses } from "@/utils/mock";
import { Stagger, StaggerItem, Reveal } from "@/components/motion/reveal";
import { CourseCard, CourseFee } from "@/modules/courses/CourseCard";
import { CUP_SLOT_ID } from "./cup-slot";

async function fetchCourses() {
  const res = await api.get<CoursesList>("/courses");
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to fetch courses data");
  }
  return res.data.data;
}

type FeeState =
  | { status: "pending" }
  | { status: "error"; retry: () => void; retrying: boolean }
  | { status: "ready"; fee?: number };

export default function Programs() {
  const { data, isError, refetch, isFetching } = useQuery({
    queryKey: ["landing-programs"],
    queryFn: fetchCourses,
    staleTime: 10 * 60 * 1000,
  });

  const feeFor = (name: string): FeeState => {
    // A failed background refetch keeps the fees already loaded; only a
    // first load that failed shows the retry.
    if (data) {
      return {
        status: "ready",
        fee: data.find((c) => c.name === name.toLowerCase())?.fee,
      };
    }
    if (isError) {
      return {
        status: "error",
        retry: () => void refetch(),
        retrying: isFetching,
      };
    }
    return { status: "pending" };
  };

  return (
    <section
      id="programs"
      aria-labelledby="programs-heading"
      // Positioned, so its text paints above the cup on its way in.
      className="container-page relative overflow-x-clip py-20 font-site sm:py-28"
    >
      <Reveal>
        {/* On large screens the middle stays empty: the hero's cup comes
            down through it on its way to the Barista card. */}
        <div className="mb-10 flex flex-col gap-6 sm:mb-8 md:flex-row md:items-end md:justify-between">
          <h2
            id="programs-heading"
            className="display text-[2.75rem] text-ink sm:text-6xl lg:text-7xl"
          >
            Pick your <em>craft.</em>
          </h2>
          <div className="max-w-lg space-y-4 md:max-w-72">
            <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
              Hands-on training from working professionals, in small cohorts on
              commercial equipment.
            </p>
            <Link
              href="/courses"
              className="group inline-flex items-center gap-2 text-[0.8125rem] text-ink outline-none"
            >
              <span className="link-underline">View all courses</span>
              <ArrowRightIcon
                aria-hidden
                className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </Reveal>

      <Stagger className="grid gap-x-8 gap-y-16 md:grid-cols-3">
        {listedCourses.map((course) => (
          <StaggerItem key={course.slug}>
            <CourseCard
              course={course}
              fee={<ProgramFee fee={feeFor(course.name)} />}
              objectId={course.slug === "barista" ? CUP_SLOT_ID : undefined}
            />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-16 flex flex-col gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-2xl text-ink sm:text-3xl">
          Not sure which course is <em>right for you?</em>
        </p>
        <Link
          href="#inquiry"
          className="group inline-flex shrink-0 items-center gap-2 text-[0.8125rem] text-ink outline-none"
        >
          <span className="link-underline">Talk to an advisor</span>
          <ArrowRightIcon
            aria-hidden
            className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
          />
        </Link>
      </Reveal>
    </section>
  );
}

function ProgramFee({ fee }: { fee: FeeState }) {
  if (fee.status === "pending") {
    return (
      <div aria-hidden className="space-y-1.5 pt-1">
        <div className="skeleton-shimmer h-4 w-32 bg-hairline" />
        <div className="skeleton-shimmer h-2.5 w-40 bg-hairline" />
      </div>
    );
  }

  if (fee.status === "error") {
    return (
      <div className="relative z-[2] flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[0.8125rem] text-ink-muted">
        <span>Couldn&apos;t load the fee.</span>
        <button
          type="button"
          onClick={fee.retry}
          disabled={fee.retrying}
          className="inline-flex items-center gap-1.5 text-ink underline underline-offset-4 outline-none hover:text-pine focus-visible:ring-2 focus-visible:ring-clay disabled:opacity-60"
        >
          <ArrowClockwiseIcon
            aria-hidden
            className={cn("size-3.5", fee.retrying && "animate-spin")}
          />
          {fee.retrying ? "Retrying…" : "Try again"}
        </button>
      </div>
    );
  }

  return <CourseFee fee={fee.fee} fallback="Contact us for pricing" />;
}
