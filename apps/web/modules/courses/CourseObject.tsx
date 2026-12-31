import Image from "next/image";
import type { CourseDetail } from "@/utils/mock";
import { cn } from "@/lib/utils";
import { courseCutouts } from "@/components/site/cutouts";
import { LiquidReveal } from "@/components/site/liquid-reveal";

/**
 * The thing a course teaches you to make, turning into what it's made from
 * under the cursor. A course without a cut-out gets its photo, cropped to the
 * same circle. The parent has to be positioned (see LiquidReveal).
 */
export function CourseObject({
  course,
  className,
  sizes = "(min-width: 768px) 26rem, 100vw",
  preload,
  ...reveal
}: {
  course: Pick<CourseDetail, "slug" | "name" | "videoPlaceholder">;
  className?: string;
  /** For the photo of a course without a cut-out. */
  sizes?: string;
  preload?: boolean;
} & Pick<
  React.ComponentProps<typeof LiquidReveal>,
  "idle" | "rings" | "trailSize" | "still" | "canvasClassName"
>) {
  const cutout = courseCutouts[course.slug];
  if (cutout) {
    return (
      <LiquidReveal
        {...cutout}
        {...reveal}
        preload={preload}
        className={className}
      />
    );
  }

  return (
    <div className={cn("relative aspect-square", className)}>
      {/* 8.33% in on each side is the cut-outs' circle. */}
      <div className="absolute inset-[8.33%] overflow-hidden rounded-full bg-surface">
        <Image
          src={course.videoPlaceholder}
          alt={`${course.name} training`}
          fill
          preload={preload}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    </div>
  );
}
