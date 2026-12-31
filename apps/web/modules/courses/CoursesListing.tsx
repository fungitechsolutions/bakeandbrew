import {
  courseCategories,
  listedCourses,
  type CourseCategory,
} from "@/utils/mock";
import { FilterWords } from "@/components/site/filter-words";
import ClosingCta from "@/components/landing/ClosingCta";
import { RisingWords } from "@/components/site/rising-words";
import { CourseRow } from "./CourseRow";

/** Categories that have at least one listed course, in course order. */
export const listedCategories = [
  ...new Set(listedCourses.map((course) => course.category)),
];

export function isListedCategory(value: unknown): value is CourseCategory {
  return listedCategories.includes(value as CourseCategory);
}

/** The /courses page: a one-line question, the filters as its answers, then a row per course. */
export function CoursesListing({
  category,
  fees,
}: {
  /** Active filter; null shows every listed course. */
  category: CourseCategory | null;
  /** Fees by backend course name, or null when they couldn't be loaded. */
  fees: Map<string, number> | null;
}) {
  const shown = category
    ? listedCourses.filter((course) => course.category === category)
    : listedCourses;

  return (
    <main id="main-content" className="bg-paper font-site">
      <header className="container-page pt-10 pb-12 sm:pt-14 sm:pb-16">
        <h1 className="display text-[23vw] text-ink sm:text-[min(13vw,11.7rem)] sm:whitespace-nowrap">
          <RisingWords>What will you</RisingWords>{" "}
          <em>
            <RisingWords from={3}>make?</RisingWords>
          </em>
        </h1>

        <div className="mt-10 flex flex-col gap-10 lg:mt-14 lg:flex-row-reverse lg:items-end lg:justify-between">
          <p
            className="animate-rise max-w-sm text-base leading-relaxed text-ink-muted"
            style={{ "--i": 6 } as React.CSSProperties}
          >
            Four-week, hands-on programs in coffee, baking and the bar, taught
            on commercial equipment by people who work in the trade.
          </p>
          <div
            className="animate-rise"
            style={{ "--i": 7 } as React.CSSProperties}
          >
            <FilterWords
              label="Filter courses"
              options={[
                {
                  href: "/courses",
                  label: "Everything",
                  count: listedCourses.length,
                  active: category === null,
                },
                ...listedCategories.map((key) => ({
                  href: `/courses?type=${key}`,
                  label: courseCategories[key],
                  count: listedCourses.filter((c) => c.category === key).length,
                  active: category === key,
                })),
              ]}
            />
            <p className="sr-only" aria-live="polite">
              {shown.length} {shown.length === 1 ? "course" : "courses"} shown
            </p>
          </div>
        </div>
      </header>

      <section
        aria-label="Courses"
        className="container-page overflow-x-clip pb-20 sm:pb-28"
      >
        {/* Re-keyed per filter so the rows rise in again. */}
        <div key={category ?? "all"} className="animate-rise">
          {shown.map((course, i) => (
            <CourseRow
              key={course.slug}
              course={course}
              fee={fees?.get(course.name.toLowerCase())}
              index={i}
            />
          ))}
        </div>
      </section>

      <ClosingCta
        secondary={{ href: "/#inquiry", label: "Talk to an advisor" }}
      />
    </main>
  );
}
