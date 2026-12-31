import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import type { CourseDetail } from "@/utils/mock";
import { COURSE_PRICE_VAT_NOTE } from "@/components/courses/course-styles";
import { CourseObject } from "./CourseObject";
import { formatFee } from "./course-fees";

/**
 * A course as the thing you learn to make. The whole card is one link; put
 * anything clickable in `fee` above it (relative z-[2]).
 */
export function CourseCard({
  course,
  fee,
  objectId,
}: {
  course: CourseDetail;
  /** What to show for the fee, usually a <CourseFee />. */
  fee: React.ReactNode;
  /** Id for the box around the cut-out (the home hero's cup lands on one). */
  objectId?: string;
}) {
  return (
    <article className="group relative">
      <div id={objectId} className="relative mx-auto max-w-[26rem]">
        <CourseObject
          course={course}
          trailSize={0.3}
          canvasClassName="-inset-[14%] size-[128%]"
        />
      </div>

      <div className="mt-2 flex items-start justify-between gap-4 border-t border-ink pt-5">
        <div className="min-w-0 space-y-2">
          <h3 className="font-display text-5xl leading-[0.95] tracking-[-0.02em] text-ink lg:text-6xl">
            <Link
              href={`/courses/${course.slug}`}
              className="outline-none after:absolute after:inset-0 after:z-[1] focus-visible:after:ring-2 focus-visible:after:ring-clay"
            >
              {course.name}
            </Link>
          </h3>
          <p className="text-[0.9375rem] text-ink-muted">{course.tagline}</p>
          <p className="text-[0.8125rem] text-ink-muted">
            {course.duration} · {course.difficulty}
          </p>
          {fee}
        </div>
        <ArrowUpRightIcon
          aria-hidden
          weight="light"
          className="size-7 shrink-0 text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
    </article>
  );
}

/** A fee in paisa with its VAT note, or a fallback when there is none. */
export function CourseFee({
  fee,
  fallback = "Fee on request",
}: {
  fee: number | null | undefined;
  fallback?: string;
}) {
  if (fee == null) {
    return <p className="pt-1 text-[0.8125rem] text-ink-muted">{fallback}</p>;
  }
  return (
    <div className="pt-1">
      <p className="font-label text-sm tracking-[0.06em] text-ink tabular-nums">
        {formatFee(fee)}
      </p>
      <p className="mt-0.5 text-[0.6875rem] text-ink-muted">
        {COURSE_PRICE_VAT_NOTE}
      </p>
    </div>
  );
}
