"use client";

import { useGsap } from "@/lib/useGsap";

/**
 * Scroll-scrubbed parallax. Moves its child vertically as the section scrolls
 * through the viewport. `speed` > 0 moves slower than scroll (drifts up),
 * negative drifts down. Keep values small (0.1–0.4) for a tasteful effect.
 */
export default function Parallax({
  speed = 0.2,
  className = "",
  children,
  ...rest
}) {
  const scope = useGsap(
    ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.to(scope.current, {
        yPercent: -speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    [speed]
  );

  return (
    <div ref={scope} className={className} {...rest}>
      {children}
    </div>
  );
}
