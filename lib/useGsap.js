"use client";

import { useLayoutEffect, useRef } from "react";
import { registerGsap, prefersReducedMotion } from "./gsap";

/**
 * Scoped GSAP hook.
 *
 * Usage:
 *   const scope = useGsap((ctx, gsap) => {
 *     gsap.from(".thing", { y: 40, opacity: 0, stagger: 0.1 });
 *   }, [deps]);
 *   return <div ref={scope}>...</div>;
 *
 * - All selectors inside `setup` are scoped to the returned ref.
 * - Animations are reverted automatically on unmount (gsap.context cleanup).
 * - When the user prefers reduced motion, `reduced` is true so callers can
 *   skip movement and just set final states.
 */
export function useGsap(setup, deps = []) {
  const scopeRef = useRef(null);

  useLayoutEffect(() => {
    if (!scopeRef.current) return;
    const { gsap, ScrollTrigger } = registerGsap();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context((self) => {
      setup({ ctx: self, gsap, ScrollTrigger, reduced });
    }, scopeRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}
