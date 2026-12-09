import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { templates } from "@/data/templates";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/templates",
    "/pricing",
    "/how-it-works",
    "/get-started",
    "/campus-ambassador",
    "/contact",
    "/privacy",
    "/terms",
    "/refund-policy",
    ...templates.flatMap((t) => ["/templates/" + t.slug, "/preview/" + t.slug]),
  ];
  return paths.map((path) => ({ url: new URL(path, site.origin).href }));
}
