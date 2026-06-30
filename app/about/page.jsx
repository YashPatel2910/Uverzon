import {
  getCompany,
  getValues,
  getStats,
  getWhyChoose,
  getPageContent,
} from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import TextBlock from "@/components/sections/TextBlock";
import InfoGrid from "@/components/sections/InfoGrid";
import BigStats from "@/components/sections/BigStats";
import QuoteBlock from "@/components/sections/QuoteBlock";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about Uverzon — our mission, story, values, and commitment to connecting talent with opportunity across the USA.",
  path: "/about",
});

export default async function AboutPage() {
  const [company, values, stats, whyChoose, c] = await Promise.all([
    getCompany(),
    getValues(),
    getStats(),
    getWhyChoose(),
    getPageContent("about"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        highlight={c.highlight}
        description={c.intro}
      />

      {/* Story (with photo) + stats */}
      <Section>
        <TextBlock
          eyebrow={c.story.eyebrow}
          title={c.story.title}
          highlight={c.story.highlight}
          body={c.story.body}
          image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop"
          imageAlt="The Uverzon team collaborating"
          imageCaption="A team that actually shows up for you."
          imageIcon="users"
        />
        <BigStats stats={stats} className="mt-20" />
      </Section>

      {/* Mission (with photo) */}
      <Section hairline>
        <TextBlock
          eyebrow={c.mission.eyebrow}
          title={c.mission.title}
          highlight={c.mission.highlight}
          body={c.mission.body}
          reverse
          image="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80&auto=format&fit=crop"
          imageAlt="A successful placement handshake"
          imageCaption="Connecting the right people with the right roles."
          imageIcon="handshake"
        />
      </Section>

      {/* Approach */}
      <Section>
        <SectionHeading
          icon="target"
          eyebrow={c.approach.eyebrow}
          title={c.approach.title}
          highlight={c.approach.highlight}
        />
        <InfoGrid items={c.approach.items} columns={4} className="mt-14" />
      </Section>

      {/* Values */}
      <Section hairline>
        <SectionHeading
          icon="spark"
          eyebrow="What we value"
          title="The principles behind every placement"
          highlight="principles"
          description="These aren't poster slogans — they're how we actually operate, every day."
        />
        <InfoGrid
          items={values.map((v) => ({ ...v, icon: "spark" }))}
          columns={4}
          numbered
          className="mt-14"
        />
      </Section>

      {/* What makes us different */}
      <Section>
        <SectionHeading
          icon="shield"
          eyebrow="Why we're different"
          title="No spam. No chaos. Just results."
          highlight="results."
          description="We deliberately do the opposite of the job-board grind."
        />
        <InfoGrid items={whyChoose.differentiators} columns={4} className="mt-14" />
      </Section>

      {/* Quote */}
      <Section>
        <QuoteBlock
          quote="Talented people shouldn't struggle to find the right opportunities, and companies shouldn't struggle to find the right talent. Everything we do comes back to that."
          name={company.name}
          role={company.tagline}
        />
      </Section>

      <CtaBanner
        title="Want to work with a team that actually shows up?"
        highlight="shows up?"
        description="Whether you're hiring or job hunting, let's talk about your goals."
      />
    </>
  );
}
