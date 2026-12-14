import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { realProjects } from "@/data/projects";
import { activities } from "@/data/activities";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...realProjects.map((p) => `/projects/${p.slug}`), ...activities.filter((a) => !a.placeholder).map((a) => `/activities/${a.slug}`)];
  return paths.map((p) => ({ url: `${profile.siteUrl}${p}` }));
}
