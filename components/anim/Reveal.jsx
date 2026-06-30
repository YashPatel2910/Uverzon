"use client";

import { useGsap } from "@/lib/useGsap";

const fromMap = {
  up: { y: 48 },
  down: { y: -48 },
  left: { x: 48 },
  right: { x: -48 },
  none: {},
};

/**
 * Scroll-triggered reveal. Children fade + slide into place when the element
 * enters the viewport. If `stagger` is set, direct children animate in sequence.
 *
 * Props:
 *  - as: element/component to render (default "div")
 *  - from: "up" | "down" | "left" | "right" | "none"
 *  - stagger: number — when > 0, animate direct children with this stagger
 *  - delay, duration, distance: fine-tuning
 *  - start: ScrollTrigger start (default "top 85%")
 *  - once: only play once (default true)
 */
export default function Reveal({
  as: Tag = "div",
  from = "up",
  stagger = 0,
  delay = 0,
  duration = 0.9,
  start = "top 85%",
  once = true,
  className = "",
  children,
  ...rest
}) {
  const scope = useGsap(
    ({ gsap, reduced }) => {
      const targets = stagger > 0 ? gsap.utils.toArray(":scope > *") : [":scope"];
      const offset = fromMap[from] ?? fromMap.up;

      if (reduced) {
        gsap.set(targets, { opacity: 1, x: 0, y: 0 });
        return;
      }

      gsap.set(targets, { opacity: 0, ...offset });
      gsap.to(targets, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        stagger: stagger || 0,
        scrollTrigger: {
          trigger: scope.current,
          start,
          toggleActions: once ? "play none none none" : "play none none reverse",
        },
      });
    },
    [from, stagger, delay, duration, start, once]
  );

  return (
    <Tag ref={scope} className={className} {...rest}>
      {children}
    </Tag>
  );
}
