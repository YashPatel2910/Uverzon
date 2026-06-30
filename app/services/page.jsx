import {
  getServices,
  getWhyChoose,
  getFaqs,
  getPageContent,
} from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Services from "@/components/Services";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ProcessSteps from "@/components/sections/ProcessSteps";
import WhyChoose from "@/components/sections/WhyChoose";
import FaqList from "@/components/sections/FaqList";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Job placement, recruitment, talent acquisition, background checks, IT training, and accounting — workforce solutions across the USA.",
  path: "/services",
});

export default async function ServicesPage() {
  const [services, whyChoose, faqs, c] = await Promise.all([
    getServices(),
    getWhyChoose(),
    getFaqs(),
    getPageContent("services"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        highlight={c.highlight}
        description={c.intro}
      />

      {/* Service grid */}
      <Section>
        <SectionHeading
          icon="briefcase"
          eyebrow={c.overviewEyebrow}
          title={c.overviewTitle}
          highlight={c.overviewHighlight}
        />
        <div className="mt-2">
          <Services services={services} bare />
        </div>
      </Section>

      {/* Process */}
      <Section hairline>
        <SectionHeading
          icon="rocket"
          eyebrow={c.processEyebrow}
          title={c.processTitle}
          highlight={c.processHighlight}
          description={c.processIntro}
        />
        <ProcessSteps />
      </Section>

      {/* Why choose us — tabbed */}
      <Section>
        <SectionHeading
          icon="handshake"
          eyebrow={c.whyEyebrow}
          title={c.whyTitle}
          highlight={c.whyHighlight}
          description={c.whyIntro}
        />
        <div className="mt-12">
          <WhyChoose whyChoose={whyChoose} />
        </div>
      </Section>

      {/* FAQ */}
      <Section hairline>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            icon="chat"
            eyebrow="FAQ"
            title="Common questions about our services"
            highlight="services"
            description="Visa support, timelines, industries, and how we work."
          />
          <FaqList faqs={faqs} className="mt-12" />
        </div>
      </Section>

      <CtaBanner
        title="Need a custom staffing solution?"
        highlight="staffing solution?"
        description="Tell us about your hiring goals and we'll build a plan around them."
      />
    </>
  );
}
