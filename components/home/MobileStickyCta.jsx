"use client";

import Link from "next/link";

export default function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-white/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex max-w-lg gap-3">
        <Link
          href="/contact"
          className="btn btn-primary !min-h-[48px] flex-1 !px-4 !text-sm"
        >
          Get Placed Free
        </Link>
        <Link
          href="/plans"
          className="btn btn-ghost !min-h-[48px] !px-5 !text-sm"
        >
          Plans
        </Link>
      </div>
    </div>
  );
}
