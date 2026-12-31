import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import type { CourseDetail } from "@/utils/mock";
import { cn } from "@/lib/utils";
import { CourseFee } from "./CourseCard";
import { CourseObject } from "./CourseObject";

/** A full-width course on /courses; every other one is mirrored. */
export function CourseRow({
  course,
  fee,
  index,
}: {
  course: CourseDetail;
  /** In paisa; undefined when the fee couldn't be loaded. */
  fee: number | undefined;
  index: number;
}) {
  const facts = [course.duration, course.format, course.difficulty];

  return (
    <article className="group relative grid items-center gap-x-16 gap-y-4 border-t border-hairline py-10 sm:py-14 lg:grid-cols-2">
      <div
        className={cn(
          "relative mx-auto w-full max-w-[26rem] lg:max-w-[36rem]",
          index % 2 === 1 && "lg:order-2",
        )}
      >
        <CourseObject
          course={course}
          trailSize={0.26}
          preload={index === 0}
          sizes="(min-width: 1024px) 36rem, 26rem"
          canvasClassName="-inset-[10%] size-[120%]"
        />
      </div>

      <div>
        <h2 className="display text-[clamp(4rem,9.5vw,9rem)] text-ink">
          <Link
            href={`/courses/${course.slug}`}
            className="outline-none after:absolute after:inset-0 after:z-[1] focus-visible:after:ring-2 focus-visible:after:ring-clay focus-visible:after:ring-inset"
          >
            {course.name}
          </Link>
        </h2>
        <p className="mt-3 font-display text-2xl text-ink italic sm:text-3xl">
          {course.tagline}
        </p>
        <p className="mt-5 max-w-md text-base leading-relaxed text-ink-muted">
          {course.shortDescription}
        </p>
        <p className="mt-4 text-[0.875rem] text-ink-muted">
          {facts.join(" · ")}
        </p>
        <div className="mt-7 flex max-w-md items-end justify-between gap-6 border-t border-ink pt-4">
          <CourseFee fee={fee} />
          <span
            aria-hidden
            className="inline-flex shrink-0 items-center gap-2 pb-0.5 text-[0.8125rem] text-ink"
          >
            <span className="link-underline group-hover:bg-size-[100%_1px]">
              View course
            </span>
            <ArrowRightIcon className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
