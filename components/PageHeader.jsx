import Reveal from "@/components/anim/Reveal";
import RevealText from "@/components/anim/RevealText";

/**
 * Inner-page hero — editorial light band with a faint hairline grid.
 */
export default function PageHeader({ title, description, eyebrow, highlight = "" }) {
  return (
    <section className="relative overflow-hidden pt-28 pb-12 sm:pt-44 sm:pb-16">
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_20%,#000_20%,transparent_72%)] opacity-60" />

      <div className="container-x relative">
        <div className="max-w-3xl">
          {eyebrow && (
            <Reveal from="up">
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
          )}
          <RevealText
            as="h1"
            text={title}
            highlight={highlight}
            className="mt-6 h-display text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-7xl"
          />
          {description && (
            <Reveal from="up" delay={0.1}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 sm:text-xl">
                {description}
              </p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
