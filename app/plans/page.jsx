import { getPlans, getPlanFaqs, getPageContent } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Plans from "@/components/Plans";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureComparison from "@/components/sections/FeatureComparison";
import InfoGrid from "@/components/sections/InfoGrid";
import FaqList from "@/components/sections/FaqList";

export const metadata = buildMetadata({
  title: "Service Plans",
  description:
    "Uverzon placement plans — Starter, Premium, and Elite packages with resume prep, interview coaching, job applications, and job-guarantee terms.",
  path: "/plans",
});

export default async function PlansPage() {
  const [plans, planFaqs, c] = await Promise.all([
    getPlans(),
    getPlanFaqs(),
    getPageContent("plans"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        highlight={c.highlight}
        description={c.intro}
      />

      {/* Plan cards */}
      <Plans plans={plans} />

      {/* Comparison table */}
      <Section hairline>
        <SectionHeading
          icon="target"
          eyebrow={c.compareEyebrow}
          title={c.compareTitle}
          highlight={c.compareHighlight}
          description="Pick the level of support that matches where you are in your search."
        />
        <div className="mt-12">
          <FeatureComparison rows={c.comparison} plans={plans} />
        </div>
      </Section>

      {/* Guarantee / promise */}
      <Section>
        <SectionHeading
          icon="shield"
          eyebrow={c.guaranteeEyebrow}
          title={c.guaranteeTitle}
          highlight={c.guaranteeHighlight}
          description="Transparent pricing and a real commitment to getting you placed."
        />
        <InfoGrid items={c.guarantee} columns={3} className="mt-14" />
      </Section>

      {/* Plan FAQ */}
      <Section hairline>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            icon="chat"
            eyebrow={c.faqEyebrow}
            title={c.faqTitle}
            highlight={c.faqHighlight}
          />
          <FaqList faqs={planFaqs} className="mt-12" />
        </div>
      </Section>

      <CtaBanner
        title="Not sure which plan fits?"
        highlight="which plan fits?"
        description="Book a free consultation and we'll recommend the right level for your goals."
      />
    </>
  );
}
