import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/constants";

const SITE_URL = "https://asterdev.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/projects",
    ...PROJECTS.filter((project) => !project.wip).map((project) => `/projects/${project.slug}`),
    "/200-days-of-kpi",
    "/200-days-of-rl",
    "/tools/holiday-optimizer",
    "/blog/gemm-optimization",
    "/blog/layoff-gt",
    "/blog/hello-world",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
