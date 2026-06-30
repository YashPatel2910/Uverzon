import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqList from "@/components/sections/FaqList";

export default function HomeFaq({ faqs, limit }) {
  const items = limit ? faqs?.slice(0, limit) : faqs;
  return (
    <Section id="faq">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Common questions about OPT, F1, placement timelines, and our service plans."
        />
        <FaqList faqs={items} className="mt-10" />
      </div>
    </Section>
  );
}
