import Reveal from "@/components/anim/Reveal";
import Counter from "@/components/anim/Counter";

/**
 * Row of animated stat counters. `stats` = [{ value, label }].
 */
export default function StatsStrip({ stats = [], className = "" }) {
  return (
    <Reveal
      from="up"
      stagger={0.1}
      className={`grid grid-cols-2 gap-4 lg:grid-cols-4 ${className}`}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-[var(--line)] bg-white px-5 py-7 text-center"
        >
          <p className="h-display text-4xl font-bold sm:text-5xl">
            <Counter value={stat.value} />
          </p>
          <p className="mt-2 text-xs font-medium uppercase tracking-wider text-ink-3 sm:text-sm">
            {stat.label}
          </p>
        </div>
      ))}
    </Reveal>
  );
}
