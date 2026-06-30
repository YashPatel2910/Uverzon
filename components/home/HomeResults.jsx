import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import BigStats from "@/components/sections/BigStats";

export default function HomeResults({ stats }) {
  return (
    <Section id="results">
      <SectionHeading
        eyebrow="The results"
        title="Outcomes that build confidence"
        highlight="confidence"
        description="A focused placement network moving candidates and employers forward — with numbers to back it up."
      />
      <BigStats stats={stats} className="mt-14" />
    </Section>
  );
}
