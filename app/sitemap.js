import { getStories, getServices } from "@/lib/api";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const staticRoutes = ["", "/about", "/services", "/success-stories", "/plans", "/contact"];

export default async function sitemap() {
  let stories = [];
  let services = [];
  try {
    [stories, services] = await Promise.all([getStories(), getServices()]);
  } catch {
    stories = [];
    services = [];
  }

  const staticEntries = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceEntries = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug || service.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const storyEntries = stories.map((story) => ({
    url: `${SITE_URL}/success-stories/${story.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...serviceEntries, ...storyEntries];
}
