import Tilt from "@/components/ui/Tilt";
import Reveal from "@/components/anim/Reveal";
import Icon from "@/components/ui/Icon";

/**
 * Generic icon-card grid. Drives "approach", "guarantee", "expectations",
 * "differentiators" — anything that's a list of { icon, title, description }.
 */
const colClass = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export default function InfoGrid({ items = [], columns = 4, numbered = false, className = "" }) {
  return (
    <Reveal
      from="up"
      stagger={0.1}
      className={`grid gap-5 ${colClass[columns] ?? colClass[4]} ${className}`}
    >
      {items.map((item, i) => (
        <Tilt key={item.title} innerClassName="card flex flex-col">
          {numbered ? (
            <span className="tilt-pop font-display text-5xl font-bold text-ink-3">
              {String(i + 1).padStart(2, "0")}
            </span>
          ) : (
            <span className="tilt-pop inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--ink)] text-white">
              <Icon name={item.icon || "spark"} className="h-7 w-7" />
            </span>
          )}
          <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">{item.description}</p>
        </Tilt>
      ))}
    </Reveal>
  );
}
