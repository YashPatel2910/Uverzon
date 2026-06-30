"use client";

import { useState } from "react";
import Reveal from "@/components/anim/Reveal";

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-[var(--line)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group flex w-full items-center justify-between gap-4 py-6 text-left"
      >
        <span className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-[var(--accent-2)] sm:text-xl">
          {item.question}
        </span>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line-strong)] text-ink transition-transform duration-300 ${
            isOpen ? "rotate-45 border-[var(--ink)] bg-[var(--ink)] text-white" : ""
          }`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div
        className="grid transition-all duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-6 text-base leading-relaxed text-ink-2">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

/** Reusable FAQ accordion. `faqs` = [{ question, answer }]. */
export default function FaqList({ faqs = [], defaultOpen = 0, className = "" }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  return (
    <Reveal from="up" stagger={0.08} className={`border-t border-[var(--line)] ${className}`}>
      {faqs.map((item, i) => (
        <FaqItem
          key={item.question}
          item={item}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
        />
      ))}
    </Reveal>
  );
}
