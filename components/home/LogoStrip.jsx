"use client";

import Reveal from "@/components/anim/Reveal";
import Marquee from "@/components/anim/Marquee";

const partners = [
  "Capital One",
  "Deloitte",
  "IBM",
  "Accenture",
  "Amazon",
  "TCS",
  "Wipro",
  "Infosys",
  "Cognizant",
  "Managed Staffing",
];

function LogoItem({ name }) {
  return (
    <span className="select-none whitespace-nowrap font-display text-xl font-bold text-ink-3 transition-colors hover:text-ink sm:text-2xl">
      {name}
    </span>
  );
}

/**
 * Slim, professional "trusted by" marquee strip. Sits directly under the hero
 * to lead with credibility.
 */
export default function LogoStrip() {
  return (
    <section className="band-soft border-y border-[var(--line)] py-12">
      <div className="container-x">
        <Reveal from="up">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-ink-3">
            Companies our candidates get placed at
          </p>
        </Reveal>
      </div>
      <div className="mt-8">
        <Marquee
          items={partners}
          speed={34}
          className="mask-fade-x"
          gap="gap-14"
          renderItem={(name) => <LogoItem name={name} />}
        />
      </div>
    </section>
  );
}
