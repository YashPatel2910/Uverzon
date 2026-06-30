import {
  getCompany,
  getStats,
  getStories,
  getServices,
  getPlans,
  getFaqs,
} from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import HomePageLayout from "@/components/home/HomePageLayout";
import Panel from "@/components/home/Panel";
import HomeHero from "@/components/home/HomeHero";
import LogoStrip from "@/components/home/LogoStrip";
import HomeServices from "@/components/home/HomeServices";
import HomeProcess from "@/components/home/HomeProcess";
import HomeResults from "@/components/home/HomeResults";
import HomeStories from "@/components/home/HomeStories";
import HomeOptBanner from "@/components/home/HomeOptBanner";
import HomePlansPreview from "@/components/home/HomePlansPreview";
import HomeFaq from "@/components/home/HomeFaq";
import HomeCta from "@/components/home/HomeCta";

export const metadata = buildMetadata({
  title: null,
  description:
    "Uverzon connects job seekers and employers across the USA with smart recruitment, faster hiring, OPT/F1 placement support, and dependable staffing solutions.",
  path: "/",
});

export default async function HomePage() {
  const [company, stats, stories, services, plans, faqs] = await Promise.all([
    getCompany(),
    getStats(),
    getStories(),
    getServices(),
    getPlans(),
    getFaqs(),
  ]);

  return (
    <HomePageLayout>
      {/* 1 — Statement hero (full screen) */}
      <Panel top>
        <HomeHero company={company} />
      </Panel>

      {/* 2 — Trusted-by + OPT banner (two small sections share one screen) */}
      <Panel split>
        <LogoStrip />
        <section id="opt" className="section">
          <HomeOptBanner company={company} />
        </section>
      </Panel>

      {/* 3 — What we do (full screen) */}
      <Panel>
        <HomeServices services={services} />
      </Panel>

      {/* 4 — How it works (full screen) */}
      <Panel>
        <HomeProcess />
      </Panel>

      {/* 5 — Results + FAQ (two sections share one screen) */}
      <Panel split>
        <HomeResults stats={stats} />
        <HomeFaq faqs={faqs} limit={4} />
      </Panel>

      {/* 6 — Success stories (full screen) */}
      <Panel>
        <HomeStories stories={stories} />
      </Panel>

      {/* 7 — Plans (full screen) */}
      <Panel>
        <HomePlansPreview plans={plans} />
      </Panel>

      {/* 8 — Final CTA (full screen) */}
      <Panel>
        <HomeCta />
      </Panel>
    </HomePageLayout>
  );
}
