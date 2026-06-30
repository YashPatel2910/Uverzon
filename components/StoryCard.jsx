import Image from "next/image";
import Link from "next/link";
import Tilt from "@/components/ui/Tilt";
import Icon from "@/components/ui/Icon";

export default function StoryCard({ story }) {
  return (
    <Tilt
      max={7}
      innerClassName="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] shadow-[0_10px_24px_-16px_rgba(20,39,31,0.18)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={story.image}
          alt={story.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink shadow-sm">
          {story.company}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold leading-snug text-ink">
          {story.headline}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-2 line-clamp-3">
          {story.summary}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] font-bold text-white">
              {story.name.charAt(0)}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{story.name}</p>
              <p className="text-xs text-ink-3">{story.role}</p>
            </div>
          </div>
          <Link
            href={`/success-stories/${story.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-[var(--accent-2)]"
            aria-label={`Read ${story.name}'s story`}
          >
            Read
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Tilt>
  );
}
