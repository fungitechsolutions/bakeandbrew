/** Serif title for a section in the course page's main column. */
export function CourseSectionHeading({
  id,
  title,
}: {
  id: string;
  title: React.ReactNode;
}) {
  return (
    <div className="mb-8 sm:mb-10">
      <h2 id={id} className="display text-5xl text-ink sm:text-6xl lg:text-7xl">
        {title}
      </h2>
    </div>
  );
}
