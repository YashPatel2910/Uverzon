"use client";

import { useRef } from "react";
import { registerGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Magnetic hover wrapper — the child gently follows the cursor while hovered,
 * then springs back on leave. Great for primary CTAs. Pointer-fine only.
 */
export default function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const quickX = useRef(null);
  const quickY = useRef(null);

  const ensure = () => {
    if (quickX.current || !ref.current) return;
    const { gsap } = registerGsap();
    quickX.current = gsap.quickTo(ref.current, "x", { duration: 0.5, ease: "power3.out" });
    quickY.current = gsap.quickTo(ref.current, "y", { duration: 0.5, ease: "power3.out" });
  };

  const onMove = (e) => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    ensure();
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    quickX.current?.(x * strength);
    quickY.current?.(y * strength);
  };

  const onLeave = () => {
    quickX.current?.(0);
    quickY.current?.(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`block w-fit will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
