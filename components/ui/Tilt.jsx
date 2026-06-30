"use client";

import { useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

/**
 * Interactive 3D tilt wrapper. The card rotates toward the cursor in 3D
 * (perspective rotateX/Y) with a subtle forward lift, then eases back on leave.
 *
 * - Pure CSS-variable driven (no re-render, no GSAP dependency) for smoothness.
 * - Disabled for reduced-motion users and coarse (touch) pointers.
 * - `as` lets the inner card be a Link/article/etc. Extra props pass through.
 *
 * Usage:
 *   <Tilt className="card card-hover ...">...</Tilt>
 *   <Tilt as={Link} href="..." className="card ...">...</Tilt>
 */
export default function Tilt({
  as: Tag = "div",
  max = 9, // max rotation in degrees
  lift = 18, // forward translateZ on hover (px)
  glare = true,
  className = "",
  innerClassName = "",
  sceneStyle, // style applied to the outer (non-rotating) scene wrapper
  children,
  ...rest
}) {
  const innerRef = useRef(null);
  const raf = useRef(0);

  const apply = (rx, ry, mx, my) => {
    const el = innerRef.current;
    if (!el) return;
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--tz", `${lift}px`);
    if (glare) {
      el.style.setProperty("--mx", `${mx}%`);
      el.style.setProperty("--my", `${my}%`);
      el.style.setProperty("--glare-o", "1");
    }
  };

  const onMove = (e) => {
    if (prefersReducedMotion()) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches)
      return;
    const el = innerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    // tilt: top → rotateX positive, cursor-right → rotateY positive
    const rx = (0.5 - py) * 2 * max;
    const ry = (px - 0.5) * 2 * max;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => apply(rx, ry, px * 100, py * 100));
  };

  const onLeave = () => {
    cancelAnimationFrame(raf.current);
    const el = innerRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--tz", "0px");
    el.style.setProperty("--glare-o", "0");
  };

  return (
    <div
      className={`tilt-scene ${className}`}
      style={sceneStyle}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <Tag
        ref={innerRef}
        className={`tilt-card relative h-full ${innerClassName}`}
        {...rest}
      >
        {glare && (
          <span className="tilt-sheen pointer-events-none absolute inset-0 rounded-[inherit]" />
        )}
        {children}
      </Tag>
    </div>
  );
}
