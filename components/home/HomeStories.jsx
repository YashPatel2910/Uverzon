import Link from "next/link";
import Section from "@/components/ui/Section";
import Reveal from "@/components/anim/Reveal";
import RevealText from "@/components/anim/RevealText";
import StoryCard from "@/components/StoryCard";
import Icon from "@/components/ui/Icon";

export default function HomeStories({ stories }) {
  const featured = stories?.slice(0, 3) ?? [];

  return (
    <Section id="stories" hairline>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Reveal from="up">
            <span className="eyebrow">Success stories</span>
          </Reveal>
          <RevealText
            as="h2"
            text="Real placements. Real careers."
            className="mt-4 h-display text-3xl sm:text-4xl lg:text-5xl"
          />
        </div>
        <Reveal from="up" delay={0.1}>
          <Link
            href="/success-stories"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-[var(--accent-2)]"
          >
            View all stories
            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>

      <Reveal from="up" stagger={0.12} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </Reveal>
    </Section>
  );
}
