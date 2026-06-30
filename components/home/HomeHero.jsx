"use client";

import Link from "next/link";
import { useGsap } from "@/lib/useGsap";
import Magnetic from "@/components/anim/Magnetic";
import Icon from "@/components/ui/Icon";

const trust = [
  { value: "5,400+", label: "Candidates placed" },
  { value: "360+", label: "Partner companies" },
  { value: "97%", label: "Placement success" },
  { value: "12+", label: "Countries served" },
];

const LINE_1 = [{ t: "Connecting" }, { t: "talent" }, { t: "with" }];
const LINE_2 = [{ t: "opportunity" }, { t: "across" }, { t: "the" }, { t: "USA." }];

export default function HomeHero({ company }) {
  const scope = useGsap(({ gsap, reduced }) => {
    const q = gsap.utils.selector(scope.current);

    if (reduced) {
      gsap.set(q(".hero-word, .hero-fade"), { opacity: 1, y: 0, yPercent: 0 });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(q(".hero-eyebrow"), { opacity: 0, y: 16, duration: 0.6 }, 0.1)
      .from(
        q(".hero-word"),
        { yPercent: 110, opacity: 0, duration: 0.9, stagger: 0.04, ease: "power4.out" },
        0.2
      )
      .from(q(".hero-sub"), { opacity: 0, y: 18, duration: 0.7 }, 0.7)
      .from(q(".hero-cta"), { opacity: 0, y: 18, duration: 0.6, stagger: 0.1 }, 0.8)
      .from(q(".hero-stat"), { opacity: 0, y: 16, duration: 0.6, stagger: 0.07 }, 0.95);
  }, []);

  return (
    <section
      ref={scope}
      className="relative overflow-hidden pt-28 pb-14 sm:pt-44 sm:pb-20"
    >
      {/* faint hairline grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_20%,transparent_75%)] opacity-60" />

      <div className="container-x relative">
        {/* Eyebrow */}
        <div className="hero-eyebrow flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="eyebrow">Talent placement · staffing · USA</span>
          {company?.optHeadline && (
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-3">
              OPT &amp; F1 support
            </span>
          )}
        </div>

        {/* Statement headline */}
        <h1 className="mt-7 max-w-[16ch] h-display text-[2.25rem] leading-[1.05] xs:text-[2.6rem] sm:text-6xl sm:leading-[1.02] lg:text-[5.25rem]">
          <span className="block overflow-hidden pb-1">
            {LINE_1.map((w, i) => (
              <span key={i} className="hero-word mr-[0.22em] inline-block">
                {w.t}
              </span>
            ))}
          </span>
          <span className="block overflow-hidden pb-2">
            {LINE_2.map((w, i) => (
              <span key={i} className="hero-word mr-[0.22em] inline-block">
                {w.t}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="hero-sub max-w-xl text-lg leading-relaxed text-ink-2 sm:text-xl">
            Smart placement for candidates, students, and employers — from your
            first application to your signed offer.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Magnetic className="hero-cta w-full sm:w-auto">
              <Link href="/contact" className="btn btn-primary group w-full !min-h-[54px] !px-7 sm:w-auto">
                Book a free consultation
                <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Link href="/services" className="hero-cta btn btn-ghost w-full !min-h-[54px] sm:w-auto">
              Explore services
            </Link>
          </div>
        </div>

        {/* Trust stats — editorial grid with hairlines (clean 2×2 on mobile) */}
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:mt-16 sm:grid-cols-4">
          {trust.map((t) => (
            <div key={t.label} className="hero-stat bg-[var(--bg)] px-4 py-6 text-center sm:px-6 sm:py-7 sm:text-left">
              <dt className="h-display text-3xl font-bold sm:text-4xl">{t.value}</dt>
              <dd className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3 sm:text-xs">
                {t.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
