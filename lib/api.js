const API_URL = process.env.API_URL || "http://localhost:5000";

async function fetchApi(path, options = {}) {
  const res = await fetch(`${API_URL}/api${path}`, {
    ...options,
    next: options.next ?? { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`API error: ${path}`);
  }
  return res.json();
}

export const getCompany = () => fetchApi("/company");
export const getStats = () => fetchApi("/stats");
export const getServices = () => fetchApi("/services");
export const getService = (slug) => fetchApi(`/services/${slug}`);
export const getPlans = () => fetchApi("/plans");
export const getStories = () => fetchApi("/stories");
export const getStory = (slug) => fetchApi(`/stories/${slug}`);
export const getValues = () => fetchApi("/values");
export const getWhyChoose = () => fetchApi("/why-choose");
export const getWorkforceSolutions = () => fetchApi("/workforce-solutions");
export const getFaqs = () => fetchApi("/faqs");
export const getPlanFaqs = () => fetchApi("/plan-faqs");
export const getOffices = () => fetchApi("/offices");
export const getPageContent = (key) => fetchApi(`/page-content/${key}`);
