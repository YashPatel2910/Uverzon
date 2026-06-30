"use client";

import { useGsap } from "@/lib/useGsap";

/**
 * Word-by-word masked reveal for headings — no paid SplitText plugin needed.
 *
 * Renders `text` split into words, each wrapped in an overflow-hidden mask so
 * words rise up from behind a clip line. Use "\n" in `text` to force line breaks.
 * `highlight` (string) renders matching words with the gradient text class.
 *
 * Props:
 *  - as: heading tag (default "h2")
 *  - text: string to animate
 *  - highlight: substring to render with .text-gradient
 *  - delay, start: timing
 */
export default function RevealText({
  as: Tag = "h2",
  text = "",
  highlight = "",
  delay = 0,
  start = "top 88%",
  className = "",
  wordClassName = "",
  ...rest
}) {
  const scope = useGsap(
    ({ gsap, reduced }) => {
      const words = gsap.utils.toArray(".rt-word");
      if (reduced) {
        gsap.set(words, { yPercent: 0, opacity: 1 });
        return;
      }
      gsap.set(words, { yPercent: 120, opacity: 0 });
      gsap.to(words, {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.06,
        delay,
        scrollTrigger: { trigger: scope.current, start },
      });
    },
    [text, highlight, delay, start]
  );

  const lines = String(text).split("\n");
  const highlightWords = highlight
    ? new Set(highlight.toLowerCase().split(/\s+/).filter(Boolean))
    : null;

  return (
    <Tag ref={scope} className={className} {...rest}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(/(\s+)/).map((token, ti) => {
            if (token.trim() === "") return <span key={ti}>{token}</span>;
            const isHi =
              highlightWords?.has(token.toLowerCase().replace(/[^\w]/g, "")) ?? false;
            return (
              <span
                key={ti}
                className="relative inline-block overflow-hidden align-bottom"
              >
                <span
                  className={`rt-word inline-block ${
                    isHi ? "text-gradient" : ""
                  } ${wordClassName}`}
                >
                  {token}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
