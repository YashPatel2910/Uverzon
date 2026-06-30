"use client";

import { useGsap } from "@/lib/useGsap";

/**
 * Seamless infinite marquee. Renders two copies of `items` and translates the
 * track by -50%, looping forever. Pauses on hover. Set `reverse` to flip.
 */
export default function Marquee({
  items = [],
  renderItem,
  speed = 28,
  reverse = false,
  className = "",
  gap = "gap-4",
}) {
  const scope = useGsap(
    ({ gsap, reduced }) => {
      if (reduced) return;
      const track = scope.current.querySelector(".marquee-track");
      const tween = gsap.to(track, {
        xPercent: reverse ? 50 : -50,
        duration: speed,
        ease: "none",
        repeat: -1,
      });
      if (reverse) gsap.set(track, { xPercent: -50 });

      const enter = () => gsap.to(tween, { timeScale: 0, duration: 0.4 });
      const leave = () => gsap.to(tween, { timeScale: 1, duration: 0.4 });
      scope.current.addEventListener("mouseenter", enter);
      scope.current.addEventListener("mouseleave", leave);
      return () => {
        scope.current?.removeEventListener("mouseenter", enter);
        scope.current?.removeEventListener("mouseleave", leave);
      };
    },
    [speed, reverse, items.length]
  );

  const doubled = [...items, ...items];

  return (
    <div ref={scope} className={`overflow-hidden ${className}`}>
      <div className={`marquee-track flex w-max flex-nowrap ${gap}`}>
        {doubled.map((item, i) => (
          <div key={i} className="shrink-0" aria-hidden={i >= items.length}>
            {renderItem(item, i)}
          </div>
        ))}
      </div>
    </div>
  );
}
