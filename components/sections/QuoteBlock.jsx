import Reveal from "@/components/anim/Reveal";

/**
 * Editorial pull-quote. Big near-black statement on the white canvas.
 * Props: quote, name, role.
 */
export default function QuoteBlock({ quote, name, role }) {
  return (
    <Reveal from="up">
      <figure className="mx-auto max-w-4xl text-center">
        <span aria-hidden className="block font-display text-7xl leading-none text-ink-3">
          &ldquo;
        </span>
        <blockquote className="mt-2 text-balance font-display text-2xl font-bold leading-snug text-ink sm:text-3xl lg:text-4xl">
          {quote}
        </blockquote>
        {(name || role) && (
          <figcaption className="mt-8 flex items-center justify-center gap-3">
            {name && (
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ink)] font-bold text-white">
                {name.charAt(0)}
              </span>
            )}
            <span className="text-left">
              {name && <span className="block text-sm font-semibold text-ink">{name}</span>}
              {role && <span className="block text-xs text-ink-3">{role}</span>}
            </span>
          </figcaption>
        )}
      </figure>
    </Reveal>
  );
}
