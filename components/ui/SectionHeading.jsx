import RevealText from "@/components/anim/RevealText";
import Reveal from "@/components/anim/Reveal";
import Icon from "@/components/ui/Icon";

/**
 * Eyebrow + animated heading + description block used across the site.
 *
 * Props:
 *  - eyebrow, title, description
 *  - icon: optional icon name → renders an ink badge above the eyebrow
 *  - highlight: words in the title rendered with the accent
 *  - align: "center" | "left"
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  icon,
  highlight = "",
  align = "center",
  className = "",
}) {
  const center = align !== "left";
  const wrap = center ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left";

  return (
    <div className={`${wrap} ${className}`}>
      {icon && (
        <Reveal from="up">
          <div className={`mb-5 flex ${center ? "justify-center" : "justify-start"}`}>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--ink)] text-white">
              <Icon name={icon} className="h-6 w-6" />
            </span>
          </div>
        </Reveal>
      )}
      {eyebrow && (
        <Reveal from="up">
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <RevealText
        as="h2"
        text={title}
        highlight={highlight}
        className="mt-5 h-display text-[2rem] leading-[1.08] sm:text-4xl lg:text-5xl"
      />
      {description && (
        <Reveal from="up" delay={0.1}>
          <p className="mt-5 text-base leading-relaxed text-ink-2 sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
