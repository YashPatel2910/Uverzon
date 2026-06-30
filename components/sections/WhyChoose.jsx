"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/anim/Reveal";
import Tilt from "@/components/ui/Tilt";
import Icon from "@/components/ui/Icon";

const TABS = [
  { id: "jobSeekers", label: "For Job Seekers", icon: "briefcase", cta: "Find your role" },
  { id: "employers", label: "For Employers", icon: "building", cta: "Hire talent" },
];

/**
 * Tabbed benefits: Job Seekers vs Employers. `whyChoose` = { jobSeekers:[], employers:[] }
 * where each item is { title, description }.
 */
export default function WhyChoose({ whyChoose }) {
  const [tab, setTab] = useState("jobSeekers");
  const items = whyChoose?.[tab] ?? [];

  return (
    <Reveal from="up">
      {/* Tab switch */}
      <div className="mx-auto flex w-full max-w-md rounded-xl border border-[var(--line)] bg-white p-1.5">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
              tab === t.id
                ? "bg-[var(--ink)] text-white"
                : "text-ink-2 hover:text-ink"
            }`}
          >
            <Icon name={t.icon} className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Benefit grid — keyed so it re-mounts and re-animates on tab change */}
      <div key={tab} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Tilt
            key={item.title}
            max={7}
            className="block"
            sceneStyle={{ animation: `fadeUp 0.5s ease ${i * 0.06}s both` }}
            innerClassName="card !p-5"
          >
            <span className="tilt-pop flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ink)] text-white">
              <Icon name="check" className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-base font-bold text-ink">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{item.description}</p>
          </Tilt>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/contact" className="btn btn-primary group">
          {TABS.find((t) => t.id === tab)?.cta}
          <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </Reveal>
  );
}
