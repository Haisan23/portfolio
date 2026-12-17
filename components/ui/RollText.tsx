/**
 * Letter-by-letter "roll" on hover: the text slides up and a copy rolls in from below.
 * Triggers when any ancestor with the `group` (or `roll-host`) class is hovered.
 */
export default function RollText({
  children,
  className = "",
  stagger = 0.016,
}: {
  children: string;
  className?: string;
  stagger?: number;
}) {
  const chars = Array.from(children);
  const row = (prefix: string) =>
    chars.map((c, i) => (
      <span key={`${prefix}${i}`} className="roll-char" style={{ transitionDelay: `${i * stagger}s` }}>
        {c === " " ? "\u00A0" : c}
      </span>
    ));
  return (
    <span className={`roll ${className}`}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="roll-track">
        <span className="inline-flex">{row("a")}</span>
        <span className="roll-copy">{row("b")}</span>
      </span>
    </span>
  );
}
