import Link from "next/link";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/anim/Reveal";
import Tilt from "@/components/ui/Tilt";
import Icon from "@/components/ui/Icon";

export default function HomePlansPreview({ plans }) {
  return (
    <Section id="plans" hairline>
      <SectionHeading
        eyebrow="Service plans"
        title="Plans for every career stage"
        description="Starter, Premium, and Elite packages — from resume prep to dedicated placement managers and job guarantees."
      />

      <Reveal from="up" stagger={0.1} className="mt-14 grid gap-6 md:grid-cols-3">
        {plans?.map((plan) => {
          const popular = plan.popular;
          return (
            <Tilt
              key={plan.id}
              max={7}
              innerClassName={`flex flex-col rounded-2xl border p-7 sm:p-8 ${
                popular
                  ? "border-[var(--ink)] bg-[var(--ink)] text-white shadow-[0_24px_50px_-20px_rgba(20,39,31,0.55)]"
                  : "border-[var(--line)] bg-[var(--card)] shadow-[0_10px_24px_-16px_rgba(20,39,31,0.18)]"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className={`font-display text-lg font-bold ${popular ? "text-white" : "text-ink"}`}>
                  {plan.name}
                </h3>
                {popular && (
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink">
                    Popular
                  </span>
                )}
              </div>
              <p className={`tilt-pop mt-3 font-display text-4xl font-bold ${popular ? "text-white" : "text-ink"}`}>
                ${plan.price.toLocaleString()}
              </p>
              <ul className={`mt-6 flex-1 space-y-2.5 text-sm ${popular ? "text-white/80" : "text-ink-2"}`}>
                {plan.features.slice(0, 5).map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Icon name="check" className={`mt-0.5 h-4 w-4 shrink-0 ${popular ? "text-white" : "text-ink"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/plans"
                className={`mt-7 w-full ${popular ? "btn btn-light" : "btn btn-ghost"}`}
              >
                View plan
              </Link>
            </Tilt>
          );
        })}
      </Reveal>

      <Reveal from="up" className="mt-8 text-center">
        <p className="text-sm text-ink-3">
          Premium &amp; Elite plans include job guarantee terms.{" "}
          <Link href="/contact" className="font-medium text-ink underline-offset-4 hover:underline">
            Contact us
          </Link>{" "}
          for details.
        </p>
      </Reveal>
    </Section>
  );
}
