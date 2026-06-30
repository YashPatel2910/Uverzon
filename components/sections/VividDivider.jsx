/**
 * Minimal section divider — a single centered hairline. Kept as a component so
 * existing pages can drop a clean rule between sections.
 */
export default function VividDivider() {
  return (
    <div className="container-x" aria-hidden>
      <div className="h-px w-full bg-[var(--line)]" />
    </div>
  );
}
