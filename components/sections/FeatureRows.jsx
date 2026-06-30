import Reveal from "@/components/anim/Reveal";
import Icon from "@/components/ui/Icon";

/**
 * Editorial big-number feature rows. Each item: { icon, title, description }.
 * Alternating layout, oversized index numbers, hairline separation.
 */
export default function FeatureRows({ items = [] }) {
  return (
    <div className="mt-14 border-t border-[var(--line)]">
      {items.map((item, i) => (
        <Reveal key={item.title} from="up">
          <div className="group grid items-start gap-5 border-b border-[var(--line)] py-8 sm:grid-cols-[auto_auto_1fr] sm:gap-8 sm:py-10">
            {/* index */}
            <span className="h-display text-4xl font-bold leading-none text-ink-3 sm:text-5xl">
              {String(i + 1).padStart(2, "0")}
            </span>
            {/* icon */}
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--ink)] text-white">
              <Icon name={item.icon} className="h-6 w-6" />
            </span>
            {/* copy */}
            <div className="sm:pt-1">
              <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-2">
                {item.description}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
