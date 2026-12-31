export function ReviewSection({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex items-baseline justify-between gap-4 border-b border-ink/25 pb-2">
        <h3 className="font-display text-3xl text-ink">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${title.toLowerCase()}`}
          className="link-underline text-[0.8125rem] text-ink outline-none focus-visible:ring-2 focus-visible:ring-clay"
        >
          Edit
        </button>
      </div>
      <div>{children}</div>
    </section>
  );
}
