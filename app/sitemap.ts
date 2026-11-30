import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      // Set when the site is built (see next.config.ts)
      lastModified: process.env.BUILD_TIME,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/work`,
      lastModified: process.env.BUILD_TIME,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projects
      .filter((project) => project.visibility === "public")
      .map((project) => ({
        url: `${site.url}/work/${project.slug}`,
        lastModified: process.env.BUILD_TIME,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    {
      url: `${site.url}/products`,
      lastModified: process.env.BUILD_TIME,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
