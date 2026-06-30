import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStories, getStory } from "@/lib/api";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/anim/Reveal";
import Icon from "@/components/ui/Icon";

export async function generateStaticParams() {
  const stories = await getStories();
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const story = await getStory(slug);
    return buildMetadata({
      title: story.headline,
      description: story.summary,
      path: `/success-stories/${slug}`,
    });
  } catch {
    return { title: "Story Not Found" };
  }
}

export default async function StoryDetailPage({ params }) {
  const { slug } = await params;
  let story;
  try {
    story = await getStory(slug);
  } catch {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.headline,
    description: story.summary,
    author: { "@type": "Person", name: story.name },
    url: `${SITE_URL}/success-stories/${slug}`,
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <PageHeader
        eyebrow={`${story.role} · ${story.company}`}
        title={story.headline}
        description={story.summary}
      />

      <section className="section pt-0">
        <div className="container-x">
          <article className="mx-auto max-w-3xl">
            <Reveal from="up">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-[var(--line)]">
                <Image
                  src={story.image}
                  alt={story.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                  priority
                />
              </div>
            </Reveal>

            <Reveal from="up" delay={0.05}>
              <div className="mt-8 flex items-center gap-4 border-b border-[var(--line)] pb-6">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ink)] text-xl font-bold text-white">
                  {story.name.charAt(0)}
                </span>
                <div>
                  <p className="text-lg font-bold text-ink">{story.name}</p>
                  <p className="text-ink-2">
                    {story.role} at {story.company}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal from="up" delay={0.1}>
              <p className="mt-8 text-lg leading-relaxed text-ink">
                {story.summary}
              </p>
              <p className="mt-6 leading-relaxed text-ink-2">
                Our team provided end-to-end placement support — from profile
                positioning and interview preparation to offer coordination —
                helping {story.name.split(" ")[0]} secure a role that matched
                their skills and career goals.
              </p>

              <Link
                href="/success-stories"
                className="group mt-10 inline-flex items-center gap-2 font-semibold text-ink transition-colors hover:text-[var(--accent-2)]"
              >
                <Icon
                  name="arrow"
                  className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
                />
                Back to all stories
              </Link>
            </Reveal>
          </article>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
