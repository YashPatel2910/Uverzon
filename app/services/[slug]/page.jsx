import Link from "next/link";
import { notFound } from "next/navigation";
import { getServices, getService } from "@/lib/api";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/anim/Reveal";
import RevealText from "@/components/anim/RevealText";
import Magnetic from "@/components/anim/Magnetic";
import Tilt from "@/components/ui/Tilt";
import Icon from "@/components/ui/Icon";
import FeatureRows from "@/components/sections/FeatureRows";
import BigStats from "@/components/sections/BigStats";
import ProcessSteps from "@/components/sections/ProcessSteps";
import FaqList from "@/components/sections/FaqList";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const s = await getService(slug);
    return buildMetadata({
      title: s.title,
      description: s.overview || s.description,
      path: `/services/${slug}`,
    });
  } catch {
    return { title: "Service Not Found" };
  }
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  let service;
  let all;
  try {
    [service, all] = await Promise.all([getService(slug), getServices()]);
  } catch {
    notFound();
  }

  const related = (service.related || [])
    .map((id) => all.find((s) => s.id === id))
    .filter(Boolean)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.overview || service.description,
    provider: { "@type": "Organization", name: "Uverzon" },
    url: `${SITE_URL}/services/${slug}`,
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-44 sm:pb-20">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_18%,#000_18%,transparent_72%)] opacity-60" />

        <div className="container-x relative">
          <Reveal from="up">
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-2 transition-colors hover:text-ink"
            >
              <Icon name="arrow" className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1" />
              All services
            </Link>
          </Reveal>

          <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <Reveal from="up">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--ink)] text-white">
                    <Icon name={service.icon} className="h-7 w-7" />
                  </span>
                  <span className="eyebrow">{service.audience}</span>
                </div>
              </Reveal>

              <RevealText
                as="h1"
                text={service.title}
                className="mt-7 h-display text-5xl leading-[1.03] sm:text-6xl lg:text-7xl"
              />
              <Reveal from="up" delay={0.1}>
                <p className="mt-5 font-display text-xl font-bold text-ink sm:text-2xl">
                  {service.tagline}
                </p>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-2">
                  {service.overview}
                </p>
              </Reveal>

              <Reveal from="up" delay={0.15} className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Magnetic className="w-full sm:w-auto">
                  <Link href="/contact" className="btn btn-primary group w-full sm:w-auto">
                    Get started
                    <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Magnetic>
                <Link href="/plans" className="btn btn-ghost w-full sm:w-auto">View plans</Link>
              </Reveal>
            </div>

            {/* Hero stat card */}
            <Reveal from="up" delay={0.2}>
              <div className="rounded-2xl bg-[var(--ink)] p-8 text-center text-white">
                <p className="h-display !text-white text-6xl font-bold leading-none sm:text-7xl">
                  {service.heroStat?.value}
                </p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-white/50">
                  {service.heroStat?.label}
                </p>
                <div className="mt-7 space-y-2.5 border-t border-white/15 pt-6 text-left">
                  {service.features.slice(0, 4).map((f) => (
                    <div key={f} className="flex items-center gap-2.5 text-sm text-white/85">
                      <Icon name="check" className="h-4 w-4 shrink-0 text-white" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <Section hairline>
        <SectionHeading
          icon="check"
          eyebrow="What's included"
          title={`Everything in ${service.title}`}
          description="A complete, hands-on engagement — not a checklist you're left to figure out alone."
        />
        <FeatureRows items={service.included} />
      </Section>

      {/* PROCESS */}
      <Section hairline>
        <SectionHeading
          icon="rocket"
          eyebrow="How it works"
          title="A clear path, start to finish"
          description="Four deliberate steps — no guesswork, no chaos."
        />
        <ProcessSteps steps={service.process.map((p, i) => ({ ...p, step: String(i + 1).padStart(2, "0") }))} />
      </Section>

      {/* OUTCOMES */}
      <Section>
        <SectionHeading
          icon="spark"
          eyebrow="The outcome"
          title="Results that speak for themselves"
        />
        <BigStats stats={service.outcomes} className="mt-14" />
      </Section>

      {/* FAQ */}
      <Section hairline>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            icon="chat"
            eyebrow="FAQ"
            title={`${service.title} questions`}
          />
          <FaqList faqs={service.faqs} className="mt-12" />
        </div>
      </Section>

      {/* RELATED */}
      {related.length > 0 && (
        <Section hairline>
          <SectionHeading eyebrow="Explore more" title="Related services" />
          <Reveal from="up" stagger={0.1} className="mt-14 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Tilt
                key={r.id}
                as={Link}
                href={`/services/${r.slug}`}
                className="block"
                innerClassName="card card-hover group flex flex-col"
              >
                <span className="tilt-pop flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--ink)] text-white">
                  <Icon name={r.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-lg font-bold text-ink">{r.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">{r.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  Learn more
                  <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Tilt>
            ))}
          </Reveal>
        </Section>
      )}

      <CtaBanner
        title={`Ready to start with ${service.title}?`}
        description="Book a free consultation and we'll map your next step within 24 hours."
      />
    </>
  );
}
