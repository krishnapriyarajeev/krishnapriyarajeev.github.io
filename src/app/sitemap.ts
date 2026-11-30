export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const SITE = "https://krishnapriyarajeev.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/experience", "/projects", "/background", "/resume", "/resume/cv-ml", "/contact"];
  const now = new Date();

  return [
    ...routes.map((r) => ({
      url: `${SITE}${r}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${SITE}/projects/${p.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
