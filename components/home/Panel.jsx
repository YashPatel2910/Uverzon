/**
 * Full-screen scroll-snap panel (desktop ≥1024px). Each Panel fills 100vh and
 * snaps into view; on mobile it relaxes to normal document flow.
 *
 * - Default: one section per panel, vertically centered.
 * - `split`: stacks 2+ children and divides the screen between them (used to
 *   pair small sections two-per-screen).
 */
export default function Panel({ split = false, top = false, className = "", children }) {
  return (
    <div
      className={`snap-panel ${split ? "snap-panel--split" : ""} ${
        top ? "snap-panel--top" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
