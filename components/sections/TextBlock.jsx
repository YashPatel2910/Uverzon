import Image from "next/image";
import Reveal from "@/components/anim/Reveal";
import RevealText from "@/components/anim/RevealText";
import Tilt from "@/components/ui/Tilt";
import Icon from "@/components/ui/Icon";

/**
 * Two-column editorial block.
 *
 * Without `image`: sticky heading on one side, body paragraphs on the other.
 * With `image`: heading + body stack in a text column, and a photo fills the
 * opposite column (3D tilt + caption chip). `reverse` flips the sides.
 */
export default function TextBlock({
  eyebrow,
  title,
  highlight = "",
  body = [],
  reverse = false,
  image,
  imageAlt = "",
  imageCaption,
  imageIcon,
  children,
}) {
  // --- Image variant: text column + photo column ---
  if (image) {
    return (
      <div
        className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div>
          {eyebrow && (
            <Reveal from="up">
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
          )}
          <RevealText
            as="h2"
            text={title}
            highlight={highlight}
            className="mt-5 h-display text-3xl leading-[1.06] sm:text-4xl lg:text-5xl"
          />
          <Reveal from="up" delay={0.1}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-2 sm:text-lg">
              {body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {children}
          </Reveal>
        </div>

        <Reveal from={reverse ? "left" : "right"}>
          <Tilt max={6} innerClassName="relative overflow-hidden rounded-3xl border border-[var(--line)] shadow-[0_24px_50px_-24px_rgba(20,39,31,0.4)]">
            <div className="relative aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-[5/6]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,39,31,0.45)] via-transparent to-transparent" />
            </div>
            {imageCaption && (
              <div className="tilt-pop absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-[var(--ink)]/85 px-4 py-3 backdrop-blur">
                {imageIcon && (
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                    <Icon name={imageIcon} className="h-5 w-5" />
                  </span>
                )}
                <p className="text-sm font-medium text-white">{imageCaption}</p>
              </div>
            )}
          </Tilt>
        </Reveal>
      </div>
    );
  }

  // --- Default variant: sticky heading + body ---
  return (
    <div
      className={`grid items-start gap-10 lg:grid-cols-2 lg:gap-16 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="lg:sticky lg:top-28">
        {eyebrow && (
          <Reveal from="up">
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
        )}
        <RevealText
          as="h2"
          text={title}
          highlight={highlight}
          className="mt-5 h-display text-3xl leading-[1.06] sm:text-4xl lg:text-5xl"
        />
      </div>

      <Reveal from="up" delay={0.1}>
        <div className="space-y-5 text-base leading-relaxed text-ink-2 sm:text-lg">
          {body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {children}
      </Reveal>
    </div>
  );
}
