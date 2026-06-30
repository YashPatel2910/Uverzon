import Link from "next/link";
import Reveal from "@/components/anim/Reveal";
import Icon from "@/components/ui/Icon";

export default function HomeOptBanner({ company }) {
  if (!company?.optHeadline) return null;

  return (
    <div className="container-x">
      <Reveal from="up">
        <div className="relative overflow-hidden rounded-2xl bg-[var(--ink)] p-8 text-white sm:p-12">
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                <Icon name="graduation" className="h-5 w-5" />
                International students &amp; professionals
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                {company.optHeadline}
              </h2>
              <p className="mt-3 text-white/70">{company.optSubtext}</p>
            </div>
            <Link href="/contact" className="btn btn-light shrink-0">
              Get OPT / F1 Support
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
