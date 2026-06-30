"use client";

import { useGsap } from "@/lib/useGsap";
import Icon from "@/components/ui/Icon";

const DEFAULT_STEPS = [
  { step: "01", icon: "chat", title: "Free consultation", text: "Share your skills, career goals, and visa status (OPT, F1, or US citizen)." },
  { step: "02", icon: "search", title: "Profile & resume setup", text: "We optimize your resume, LinkedIn, and application strategy for US employers." },
  { step: "03", icon: "target", title: "Matched applications", text: "Targeted roles with verified companies — no random job-board spam." },
  { step: "04", icon: "rocket", title: "Interviews to offer", text: "Mock interviews, coaching, and support until you sign your offer letter." },
];

/**
 * Four-step process row with a scroll-drawn connector line (GSAP).
 * Pass `steps` to override; defaults to the placement journey.
 */
export default function ProcessSteps({ steps = DEFAULT_STEPS }) {
  const scope = useGsap(({ gsap, reduced }) => {
    const q = gsap.utils.selector(scope.current);
    const cards = q(".proc-card");

    if (reduced) {
      gsap.set(cards, { opacity: 1, y: 0 });
      gsap.set(q(".proc-line-fill"), { scaleX: 1 });
      return;
    }

    gsap.from(cards, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: scope.current, start: "top 78%" },
    });

    gsap.fromTo(
      q(".proc-line-fill"),
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top 68%", end: "bottom 72%", scrub: true },
      }
    );
  }, [steps.length]);

  return (
    <div ref={scope} className="relative mt-16">
      <div className="absolute left-0 right-0 top-7 hidden h-px bg-[var(--line)] lg:block">
        <div className="proc-line-fill h-full origin-left bg-[var(--ink)]" />
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((item) => (
          <div key={item.step} className="proc-card relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--ink)] text-white">
              <Icon name={item.icon} className="h-6 w-6" />
            </div>
            <span className="mt-5 block font-display text-xs font-bold tracking-[0.18em] text-ink-3">
              STEP {item.step}
            </span>
            <h3 className="mt-1.5 font-display text-lg font-bold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
