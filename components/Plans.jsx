import Link from "next/link";
import Section from "@/components/ui/Section";
import Reveal from "@/components/anim/Reveal";
import Tilt from "@/components/ui/Tilt";
import Icon from "@/components/ui/Icon";

const taglines = {
  starter: "Get moving with the essentials.",
  premium: "Our most popular, guarantee-backed plan.",
  elite: "Maximum support, executive focus.",
};

export default function Plans({ plans }) {
  return (
    <Section>
      <Reveal from="up" stagger={0.1} className="grid items-stretch gap-6 lg:grid-cols-3">
        {plans?.map((plan) => {
          const popular = plan.popular;
          return (
            <Tilt
              key={plan.id}
              max={7}
              className={popular ? "lg:-translate-y-4" : ""}
              innerClassName={`relative flex flex-col rounded-2xl border p-7 sm:p-8 ${
                popular
                  ? "border-[var(--ink)] bg-[var(--ink)] text-white shadow-[0_24px_50px_-20px_rgba(20,39,31,0.55)]"
                  : "border-[var(--line)] bg-[var(--card)] shadow-[0_10px_24px_-16px_rgba(20,39,31,0.18)]"
              }`}
            >
              {popular && (
                <span className="absolute right-6 top-6 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
                  Most Popular
                </span>
              )}
              <h3 className={`font-display text-lg font-bold uppercase tracking-wide ${popular ? "text-white" : "text-ink"}`}>
                {plan.name}
              </h3>
              <p className={`mt-1 text-sm ${popular ? "text-white/60" : "text-ink-3"}`}>
                {taglines[plan.id] || ""}
              </p>

              <p className={`mt-6 font-display text-6xl font-bold leading-none ${popular ? "text-white" : "text-ink"}`}>
                ${plan.price.toLocaleString()}
              </p>
              <p className={`mt-2 text-xs uppercase tracking-wider ${popular ? "text-white/50" : "text-ink-3"}`}>
                one-time placement package
              </p>

              <ul className={`mt-7 flex-1 space-y-3 border-t pt-7 ${popular ? "border-white/15" : "border-[var(--line)]"}`}>
                {plan.features.map((feature) => (
                  <li key={feature} className={`flex items-start gap-2.5 text-sm ${popular ? "text-white/85" : "text-ink-2"}`}>
                    <Icon name="check" className={`mt-0.5 h-4 w-4 shrink-0 ${popular ? "text-white" : "text-ink"}`} />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`mt-8 w-full ${popular ? "btn btn-light" : "btn btn-ghost"}`}
              >
                Get Started
              </Link>
            </Tilt>
          );
        })}
      </Reveal>
    </Section>
  );
}
