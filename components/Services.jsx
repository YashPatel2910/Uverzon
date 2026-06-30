import Link from "next/link";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/anim/Reveal";
import Tilt from "@/components/ui/Tilt";
import Icon from "@/components/ui/Icon";

function ServiceGrid({ services }) {
  return (
    <Reveal
      from="up"
      stagger={0.08}
      className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {services?.map((service) => (
        <Tilt
          key={service.id}
          as={Link}
          href={`/services/${service.slug || service.id}`}
          className="block"
          innerClassName="card card-hover group flex flex-col"
        >
          <div className="flex items-center justify-between">
            <span className="tilt-pop flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--ink)] text-white">
              <Icon name={service.icon || "spark"} className="h-6 w-6" />
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-3">
              {service.audience}
            </span>
          </div>
          <h3 className="mt-6 font-display text-xl font-bold text-ink">{service.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">
            {service.description}
          </p>
          <ul className="mt-5 space-y-2 border-t border-[var(--line)] pt-5">
            {service.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-2">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                {feature}
              </li>
            ))}
          </ul>
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
            Explore
            <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </Tilt>
      ))}
    </Reveal>
  );
}

/**
 * Services grid. In `bare` mode it renders only the grid (the parent supplies
 * the heading + Section); otherwise it wraps itself in a full section.
 */
export default function Services({ services, bare = false }) {
  if (bare) return <ServiceGrid services={services} />;

  return (
    <Section>
      <SectionHeading
        eyebrow="What we do"
        title="Smart recruitment, dependable staffing"
        description="End-to-end placement and talent acquisition — built on trust, speed, and real outcomes."
      />
      <div className="mt-14">
        <ServiceGrid services={services} />
      </div>
    </Section>
  );
}
