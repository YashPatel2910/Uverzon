import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ProcessSteps from "@/components/sections/ProcessSteps";

export default function HomeProcess() {
  return (
    <Section id="process" hairline glow="left">
      <SectionHeading
        eyebrow="How it works"
        title="Four steps from consultation to placement"
        highlight="placement"
        description="A clear, deadline-driven process — the same structured journey top placement agencies use."
      />
      <ProcessSteps />
    </Section>
  );
}
