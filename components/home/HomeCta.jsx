import Link from "next/link";
import Reveal from "@/components/anim/Reveal";
import RevealText from "@/components/anim/RevealText";
import Magnetic from "@/components/anim/Magnetic";
import Icon from "@/components/ui/Icon";

export default function HomeCta() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--ink)] px-6 py-16 text-center text-white sm:px-12 sm:py-24">
          <div className="relative mx-auto max-w-2xl">
            <Reveal from="up">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                Let&apos;s talk
              </span>
            </Reveal>
            <RevealText
              as="h2"
              text="Ready to take the next step?"
              className="mx-auto mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl"
            />
            <Reveal from="up" delay={0.1}>
              <p className="mx-auto mt-5 max-w-lg text-white/70 sm:text-lg">
                Book a free consultation. We respond within 24 hours — for job
                seekers and employers alike.
              </p>
            </Reveal>
            <Reveal from="up" delay={0.15} className="mt-9 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <Magnetic className="w-full sm:w-auto">
                <Link href="/contact" className="btn btn-light group w-full sm:w-auto">
                  Contact us today
                  <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Link
                href="/plans"
                className="btn w-full border border-white/25 text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                Explore plans
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
