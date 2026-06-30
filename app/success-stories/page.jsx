import { getStories, getStats, getPageContent } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import StoryCard from "@/components/StoryCard";
import CtaBanner from "@/components/CtaBanner";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import BigStats from "@/components/sections/BigStats";
import Reveal from "@/components/anim/Reveal";

export const metadata = buildMetadata({
  title: "Success Stories",
  description:
    "Read how Uverzon helped professionals land roles at top US companies like Capital One, Deloitte, and more.",
  path: "/success-stories",
});

export default async function SuccessStoriesPage() {
  const [stories, stats, c] = await Promise.all([
    getStories(),
    getStats(),
    getPageContent("stories"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        highlight={c.highlight}
        description={c.intro}
      />

      {/* Stats */}
      <Section>
        <SectionHeading
          icon="spark"
          eyebrow={c.statsEyebrow}
          title={c.statsTitle}
          highlight={c.statsHighlight}
          description="A focused network with measurable outcomes for candidates and employers."
        />
        <BigStats stats={stats} className="mt-14" />
      </Section>

      {/* Featured grid */}
      <Section hairline>
        <SectionHeading
          icon="users"
          eyebrow={c.gridEyebrow}
          title={c.gridTitle}
          highlight={c.gridHighlight}
        />
        <Reveal
          from="up"
          stagger={0.1}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </Reveal>
      </Section>

      <CtaBanner
        title="Your story could be next."
        highlight="next."
        description="Join the candidates we've helped land roles at companies they're proud of."
      />
    </>
  );
}
