"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { registerGsap, prefersReducedMotion } from "@/lib/gsap";
import Icon from "@/components/ui/Icon";

/**
 * Havion-style mega dropdown for the "Services" nav item.
 *
 * Desktop: opens on hover AND click, closes on mouse-leave / outside-click /
 * Escape / route change. Keyboard accessible (button toggles, Esc closes).
 * Left = gradient promo panel, right = 2-column service card grid.
 */
export default function ServicesMenu({ services = [] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const panelRef = useRef(null);
  const tlRef = useRef(null);
  const closeTimer = useRef(null);
  const pathname = usePathname();

  const active = pathname.startsWith("/services");

  // Build the open/close timeline once the panel exists.
  useEffect(() => {
    const { gsap } = registerGsap();
    const panel = panelRef.current;
    if (!panel) return;

    if (prefersReducedMotion()) {
      tlRef.current = {
        play: () => gsap.set(panel, { autoAlpha: 1, y: 0 }),
        reverse: () => gsap.set(panel, { autoAlpha: 0, y: -8 }),
      };
      gsap.set(panel, { autoAlpha: 0 });
      return;
    }

    const cards = panel.querySelectorAll(".sm-card");
    const promo = panel.querySelectorAll(".sm-promo");
    const tl = gsap
      .timeline({ paused: true })
      .set(panel, { autoAlpha: 1 })
      .fromTo(
        panel,
        { y: -10, scale: 0.98 },
        { y: 0, scale: 1, duration: 0.32, ease: "power3.out" }
      )
      .fromTo(
        promo,
        { autoAlpha: 0, x: -12 },
        { autoAlpha: 1, x: 0, duration: 0.3, stagger: 0.05, ease: "power2.out" },
        0.05
      )
      .fromTo(
        cards,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out" },
        0.08
      );

    gsap.set(panel, { autoAlpha: 0 });
    tlRef.current = tl;
    return () => tl.kill();
  }, [services.length]);

  // Drive the timeline from `open`
  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (open) tl.play();
    else tl.reverse();
  }, [open]);

  // Close on outside click + Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close when navigating
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`group relative flex items-center gap-1.5 text-sm font-medium transition-colors ${
          active || open ? "text-ink" : "text-ink-2 hover:text-ink"
        }`}
      >
        Services
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span
          className={`absolute -bottom-1.5 left-0 h-px bg-[var(--ink)] transition-all duration-300 ${
            active || open ? "w-full" : "w-0 group-hover:w-full"
          }`}
        />
      </button>

      {/* Panel */}
      <div
        ref={panelRef}
        role="menu"
        className="invisible absolute left-1/2 top-full z-50 mt-4 w-[min(90vw,52rem)] -translate-x-1/2 opacity-0"
      >
        {/* little pointer */}
        <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-[var(--line)] bg-white" />
        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[0_24px_60px_-24px_rgba(10,10,10,0.25)]">
          <div className="grid md:grid-cols-[0.85fr_1.15fr]">
            {/* Left promo (intentional dark accent panel) */}
            <div className="relative overflow-hidden bg-[var(--ink)] p-7 text-white">
              <div className="sm-promo text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Premium services
              </div>
              <h3 className="sm-promo mt-5 font-display text-2xl font-bold leading-tight">
                Smart hiring
                <br />
                starts here.
              </h3>
              <p className="sm-promo mt-3 text-sm leading-relaxed text-white/70">
                Modern recruitment, staffing, training, and global workforce
                solutions tailored for you.
              </p>
              <ul className="sm-promo mt-5 space-y-2.5">
                {["Verified recruitment", "Trusted global hiring", "Career growth support"].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-2.5 text-sm text-white/90">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                        <Icon name="check" className="h-3.5 w-3.5" />
                      </span>
                      {t}
                    </li>
                  )
                )}
              </ul>
              <Link
                href="/contact"
                className="sm-promo btn btn-light mt-6 !min-h-[44px] !px-5 !text-sm"
              >
                Get in touch
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>

            {/* Right grid */}
            <div className="p-6">
              <p className="px-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">
                Our services
              </p>
              <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {services.map((s) => (
                  <Link
                    key={s.id}
                    href={`/services/${s.slug || s.id}`}
                    role="menuitem"
                    className="sm-card group/card flex items-start gap-3.5 rounded-xl border border-transparent p-3 transition-colors hover:border-[var(--line)] hover:bg-[var(--bg-soft)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ink)] text-white transition-transform duration-300 group-hover/card:scale-105">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-display text-sm font-bold text-ink">
                        {s.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-ink-2">
                        {s.short || s.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
