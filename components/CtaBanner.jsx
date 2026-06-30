import Link from "next/link";
import Reveal from "@/components/anim/Reveal";
import RevealText from "@/components/anim/RevealText";
import Magnetic from "@/components/anim/Magnetic";
import Icon from "@/components/ui/Icon";

export default function CtaBanner({
  title = "Ready to take the next step?",
  description = "Talk to our placement team and start your journey today.",
  highlight = "",
}) {
  return (
    <section className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--ink)] px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <div className="relative mx-auto max-w-2xl">
            <RevealText
              as="h2"
              text={title}
              highlight={highlight}
              className="mx-auto font-display text-3xl font-bold leading-tight sm:text-4xl"
            />
            <Reveal from="up" delay={0.1}>
              <p className="mx-auto mt-4 max-w-lg text-white/70 sm:text-lg">
                {description}
              </p>
            </Reveal>
            <Reveal from="up" delay={0.15} className="mt-8">
              <Magnetic className="mx-auto w-full max-w-xs sm:w-auto">
                <Link href="/contact" className="btn btn-light group w-full sm:w-auto">
                  Contact us
                  <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
