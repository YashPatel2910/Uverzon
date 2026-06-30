import Link from "next/link";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/anim/Reveal";
import Tilt from "@/components/ui/Tilt";
import Icon from "@/components/ui/Icon";

export default function HomeServices({ services }) {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Our services"
        title="Six ways we move careers & companies forward"
        description="From getting hired to hiring well — placement, recruitment, training, and more, each with its own dedicated team."
      />

      <Reveal
        from="up"
        stagger={0.08}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {services?.map((service) => (
          <Tilt
            key={service.id}
            as={Link}
            href={`/services/${service.slug || service.id}`}
            className="block"
            innerClassName="card card-hover group flex flex-col"
          >
            <span className="tilt-pop flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--ink)] text-white">
              <Icon name={service.icon || "spark"} className="h-6 w-6" />
            </span>
            <h3 className="mt-6 font-display text-xl font-bold text-ink">
              {service.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">
              {service.short || service.description}
            </p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
              Explore
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </Tilt>
        ))}
      </Reveal>
    </Section>
  );
}
