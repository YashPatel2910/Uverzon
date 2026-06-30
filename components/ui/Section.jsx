/**
 * Standard section shell: vertical rhythm, max-width container, optional id,
 * optional top hairline, and optional decorative glow blobs.
 *
 * Server component (no client JS) — animations come from child Reveal wrappers.
 */
export default function Section({
  id,
  className = "",
  innerClassName = "",
  hairline = false,
  glow = null, // "left" | "right" | "center" | null
  children,
}) {
  return (
    <section
      id={id}
      className={`section ${hairline ? "hairline" : ""} ${className}`}
    >
      {glow === "left" && (
        <div className="glow-blob -left-32 top-10 h-80 w-80 bg-brand-600/20" />
      )}
      {glow === "right" && (
        <div className="glow-blob -right-32 top-20 h-96 w-96 bg-violet-600/15" />
      )}
      {glow === "center" && (
        <div className="glow-blob left-1/2 top-0 h-96 w-96 -translate-x-1/2 bg-accent-500/15" />
      )}
      <div className={`container-x relative ${innerClassName}`}>{children}</div>
    </section>
  );
}
