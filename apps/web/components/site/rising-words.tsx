/** Words that slide up out of their own line, one after the other. */
export function RisingWords({
  children,
  from = 0,
}: {
  children: string;
  /** Words already shown before these, so the stagger carries on. */
  from?: number;
}) {
  return children.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 ? " " : null}
      {/* Padding and margin cancel out: room for ascenders and descenders. */}
      <span className="-my-[0.2em] inline-block overflow-y-clip py-[0.2em]">
        <span
          className="animate-word-rise inline-block"
          style={{ "--i": from + i } as React.CSSProperties}
        >
          {word}
        </span>
      </span>
    </span>
  ));
}
