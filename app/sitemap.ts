import type { MetadataRoute } from "next";
import { origin, projectPath, projects } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${origin}/` },
    ...projects.map(({ id }) => ({ url: `${origin}${projectPath(id)}` })),
  ];
}
