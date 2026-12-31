import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  CertificateIcon,
  ChatCircleTextIcon,
  HandshakeIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/ssr";
import { getCourseBySlug, courses, listedCourses } from "@/utils/mock";
import { siteInfo } from "@/utils/site-info";
import CourseClientShells from "@/components/courses/CourseClientShells";
import { CourseSectionHeading } from "@/components/courses/CourseSectionHeading";
import { CurriculumAccordion } from "@/components/courses/CurriculumAccordion";
import { VideoPlayer } from "@/components/courses/VideoPlayer";
import { FaqList } from "@/components/courses/FAQ";
import { InstructorSection } from "@/components/courses/InstructorSection";
import { MobileEnrolBar } from "@/components/courses/MobileEnrolBar";
import {
  COURSE_PRICE_VAT_NOTE,
  courseTones,
} from "@/components/courses/course-styles";
import ClosingCta from "@/components/landing/ClosingCta";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonArrow, siteButton } from "@/components/site/button";
import { RisingWords } from "@/components/site/rising-words";
import { SectionHeading } from "@/components/site/section-heading";
import { createCourseJsonLd, createCourseMetadata } from "@/lib/seo";
import { CourseCard, CourseFee } from "@/modules/courses/CourseCard";
import { CourseObject } from "@/modules/courses/CourseObject";
import {
  formatFee,
  getCourseFee,
  getCourseFees,
} from "@/modules/courses/course-fees";
import { cn } from "@/lib/utils";

export type IconKey = "coffee" | "bartending" | "bakery" | "sushi";

const HERO_CTA_ID = "course-hero-cta";
const ENROL_CARD_ID = "course-enrol";

/* Clears the site header and the sticky section nav (h-12) when a section
   is jumped to. */
const sectionClass = "scroll-mt-16";

// Only the courses in utils/mock.ts exist; anything else is a real 404
// (notFound() alone would stream a 200 behind loading.tsx).
export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };
  return createCourseMetadata(course);
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Unknown slugs 404 before anything is fetched.
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const [fee, allFees] = await Promise.all([
    getCourseFee(slug),
    getCourseFees(),
  ]);
  const feeLabel = fee != null ? formatFee(fee) : "Fee on request";

  const tone = courseTones[course.icon];
  const otherCourses = listedCourses
    .filter((c) => c.slug !== course.slug)
    .slice(0, 3);
  const whatsappHref = `https://wa.me/${siteInfo.contact.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi, I'd like to know more about the ${course.name} course.`,
  )}`;

  const metaItems = [
    { label: "Duration", value: course.duration },
    { label: "Level", value: course.difficulty },
    { label: "Class size", value: `Max ${course.seats}` },
    { label: "Next intake", value: course.startDates[0] },
  ];

  const trust = [
    { icon: CertificateIcon, text: "Certificate on completion" },
    {
      icon: UsersThreeIcon,
      text: `Small cohorts of up to ${course.seats} students`,
    },
    { icon: HandshakeIcon, text: "Placement support after graduation" },
  ];

  return (
    <main id="main-content" className="bg-paper font-site text-ink">
      <JsonLd data={createCourseJsonLd(course, fee)} />

      {/* ── Hero ── */}
      <section
        aria-labelledby="course-hero-heading"
        className="relative isolate overflow-hidden"
      >
        <div className="container-page grid gap-x-8 pt-6 pb-14 lg:min-h-[calc(100svh-var(--header-h)-6rem)] lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-[auto_1fr] lg:pt-8 lg:pb-12">
          {/* As wide as the page or as tall as the screen allows; a letter is
              at most 0.4em wide in this face. */}
          <h1
            id="course-hero-heading"
            className="display justify-self-center text-[min(calc((100vw-2rem)/(var(--letters)*0.4)),15rem)] text-ink lg:col-span-3 lg:text-[min(calc((100vw-5rem)/(var(--letters)*0.4)),40svh,24rem)] lg:leading-[0.8]"
            style={{ "--letters": course.name.length } as React.CSSProperties}
          >
            <RisingWords>{course.name}</RisingWords>
          </h1>

          {/* Laps over the foot of the letters. */}
          <CourseObject
            course={course}
            idle="drift"
            rings
            still="split"
            preload
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="-mt-[12%] w-[min(100%,26rem)] justify-self-center lg:col-start-2 lg:row-start-2 lg:-mt-[9svh] lg:w-[min(42vw,54svh,44rem)]"
          />

          <div
            className="animate-rise relative z-[1] mt-2 space-y-6 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:max-w-xs lg:self-end"
            style={{ "--i": 4 } as React.CSSProperties}
          >
            <div className="space-y-3">
              <p className="font-display text-3xl leading-tight italic lg:text-4xl">
                {course.tagline}
              </p>
              <p className="max-w-md text-base leading-relaxed text-ink-muted">
                {course.shortDescription}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                id={HERO_CTA_ID}
                href="/admission"
                className={siteButton({ variant: "pine", size: "lg" })}
              >
                Apply now
                <ButtonArrow />
              </Link>
              <Link
                href="/#inquiry"
                className="link-underline text-[0.8125rem] text-ink outline-none"
              >
                Talk to an advisor
              </Link>
            </div>
          </div>

          <dl
            aria-label="Program details"
            className="animate-rise relative z-[1] mt-10 lg:col-start-3 lg:row-start-2 lg:mt-0 lg:mb-14 lg:w-full lg:max-w-xs lg:self-end lg:justify-self-end"
            style={{ "--i": 5 } as React.CSSProperties}
          >
            {metaItems.map(({ label, value }) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-6 border-t border-ink/20 py-3"
              >
                <dt className="text-[0.8125rem] text-ink-muted">{label}</dt>
                <dd className="text-right font-display text-xl leading-snug">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CourseClientShells
        toneKey={course.icon}
        showInstructor={course.instructors.length > 0}
      />

      {/* ── Body ── */}
      <div className="container-page grid gap-16 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
        <div className="min-w-0 space-y-20 sm:space-y-28">
          <section
            id="video"
            aria-labelledby="course-video-heading"
            className={sectionClass}
          >
            <CourseSectionHeading
              id="course-video-heading"
              title={
                <>
                  Inside the <em>training lab.</em>
                </>
              }
            />
            <VideoPlayer course={course} />
            <p className="mt-6 max-w-prose text-[0.9375rem] leading-relaxed text-ink-muted">
              See how our {course.name.toLowerCase()} sessions run: real
              equipment, guided practice, and the pace you can expect in class.
            </p>
          </section>

          <section
            id="overview"
            aria-labelledby="course-overview-heading"
            className={sectionClass}
          >
            <CourseSectionHeading
              id="course-overview-heading"
              title={
                <>
                  Learn and <em>become.</em>
                </>
              }
            />
            <p className="max-w-prose text-[0.9375rem] leading-relaxed text-ink-muted">
              {course.longDescription}
            </p>
            <h3 className="eyebrow mt-12 mb-2">
              What you&apos;ll be able to do
            </h3>
            <ol className="border-t border-ink">
              {course.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="border-b border-hairline py-5 font-display text-2xl leading-snug text-ink sm:text-[1.75rem]"
                >
                  {outcome}
                </li>
              ))}
            </ol>
          </section>

          <section
            id="curriculum"
            aria-labelledby="course-curriculum-heading"
            className={sectionClass}
          >
            <CourseSectionHeading
              id="course-curriculum-heading"
              title={
                <>
                  The full <em>curriculum.</em>
                </>
              }
            />
            <CurriculumAccordion course={course} accent={tone.accent} />
          </section>

          {course.instructors.length > 0 ? (
            <section
              id="instructor"
              aria-labelledby="course-instructor-heading"
              className={sectionClass}
            >
              <InstructorSection
                instructors={course.instructors}
                accent={tone.accent}
              />
            </section>
          ) : null}

          <section
            id="faq"
            aria-labelledby="course-faq-heading"
            className={sectionClass}
          >
            <CourseSectionHeading
              id="course-faq-heading"
              title={
                <>
                  Good to <em>know.</em>
                </>
              }
            />
            <FaqList course={course} />
          </section>
        </div>

        {/* ── Enrol card ── */}
        <aside
          aria-labelledby="course-enrol-heading"
          className="lg:sticky lg:top-[calc(var(--header-h)+5rem)] lg:self-start"
        >
          <div
            id={ENROL_CARD_ID}
            className="border border-hairline bg-surface p-6 sm:p-8"
          >
            <h2 id="course-enrol-heading" className="eyebrow">
              Course fee
            </h2>
            <p className="mt-3 font-display text-5xl leading-none text-ink tabular-nums">
              {feeLabel}
            </p>
            {fee != null ? (
              <p className="mt-2 text-[0.75rem] text-ink-muted">
                {COURSE_PRICE_VAT_NOTE} · Full program, materials included
              </p>
            ) : (
              <p className="mt-2 text-[0.75rem] text-ink-muted">
                Ask us for the current fee and payment options.
              </p>
            )}

            <div className="mt-7 border-t border-hairline pt-5">
              <p className="eyebrow">Start dates</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {course.startDates.map((date, i) => (
                  <li
                    key={date}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-[0.75rem]",
                      i === 0
                        ? "border-ink bg-ink text-paper"
                        : "border-hairline text-ink",
                    )}
                  >
                    {date}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 grid gap-2">
              <Link
                href="/admission"
                className={cn(
                  siteButton({ variant: "pine", size: "lg" }),
                  "w-full",
                )}
              >
                Apply now
                <ButtonArrow />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  siteButton({ variant: "outline", size: "lg" }),
                  "w-full",
                )}
              >
                <ChatCircleTextIcon weight="light" className="size-4" />
                Talk to an advisor
              </a>
            </div>

            <ul className="mt-7 space-y-3 border-t border-hairline pt-5">
              {trust.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 text-[0.8125rem] text-ink"
                >
                  <Icon
                    aria-hidden
                    weight="light"
                    className="size-5 shrink-0 text-clay"
                  />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* ── Other courses ── */}
      {otherCourses.length > 0 ? (
        <section
          aria-labelledby="other-courses-heading"
          className="overflow-x-clip border-t border-hairline"
        >
          <div className="container-page py-20 sm:py-28">
            <SectionHeading
              id="other-courses-heading"
              title={
                <>
                  Other <em>courses.</em>
                </>
              }
              href="/courses"
              linkLabel="View all courses"
            />
            <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
              {otherCourses.map((other) => (
                <CourseCard
                  key={other.slug}
                  course={other}
                  fee={
                    <CourseFee fee={allFees?.get(other.name.toLowerCase())} />
                  }
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ClosingCta
        applyHref="/admission"
        secondary={{ href: "/#inquiry", label: "Talk to an advisor" }}
      />

      <MobileEnrolBar
        name={course.name}
        feeLabel={feeLabel}
        heroCtaId={HERO_CTA_ID}
        enrolCardId={ENROL_CARD_ID}
      />
    </main>
  );
}
