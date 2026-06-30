import { getCompany, getOffices, getPageContent } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import InfoGrid from "@/components/sections/InfoGrid";
import Reveal from "@/components/anim/Reveal";
import Tilt from "@/components/ui/Tilt";
import Icon from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Uverzon for job placement, staffing, and recruitment support. We respond within 24 hours.",
  path: "/contact",
});

export default async function ContactPage() {
  const [company, offices, c] = await Promise.all([
    getCompany(),
    getOffices(),
    getPageContent("contact"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        highlight={c.highlight}
        description={c.intro}
      />

      {/* Form + info */}
      <ContactForm company={company} />

      {/* What to expect */}
      <Section hairline>
        <SectionHeading
          icon="rocket"
          eyebrow="What to expect"
          title="From first message to first interview"
          highlight="first interview"
          description="Reaching out is simple — here's exactly what happens next."
        />
        <InfoGrid items={c.expectations} columns={3} className="mt-14" />
      </Section>

      {/* Offices / locations */}
      <Section>
        <SectionHeading
          icon="globe"
          eyebrow="Our locations"
          title="Where you'll find us"
          highlight="find us"
          description={`Reach us anytime at ${company.hours}.`}
        />
        <Reveal from="up" stagger={0.12} className="mt-14 grid gap-6 md:grid-cols-2">
          {offices.map((office) => (
            <Tilt key={office.city} max={6} innerClassName="card card-hover flex gap-5">
              <span className="tilt-pop flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--ink)] text-white">
                <Icon name="globe" className="h-7 w-7" />
              </span>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-3">
                  {office.role}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-ink">
                  {office.city}
                </h3>
                <p className="text-sm text-ink-3">{office.country}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">
                  {office.detail}
                </p>
              </div>
            </Tilt>
          ))}
        </Reveal>
      </Section>
    </>
  );
}
