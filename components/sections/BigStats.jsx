import Reveal from "@/components/anim/Reveal";
import Counter from "@/components/anim/Counter";

/**
 * Oversized editorial stat row. `stats` = [{ value, label }].
 * Big near-black numbers on white, separated by hairlines.
 */
export default function BigStats({ stats = [], columns, className = "" }) {
  const cols =
    columns ?? (stats.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4");

  return (
    <Reveal
      from="up"
      stagger={0.12}
      className={`grid divide-y divide-[var(--line)] border-y border-[var(--line)] sm:divide-x sm:divide-y-0 ${cols} ${className}`}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="px-6 py-10 text-center sm:py-12">
          <p className="h-display text-5xl font-bold leading-none sm:text-6xl">
            <Counter value={stat.value} />
          </p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3 sm:text-sm">
            {stat.label}
          </p>
        </div>
      ))}
    </Reveal>
  );
}
