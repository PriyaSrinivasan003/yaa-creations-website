import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { company, services } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/services",
    "/gallery",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    ...services.map((s) => `/services/${s.slug}`),
    ...posts.map((p) => `/insights/${p.slug}`),
  ].map((path) => ({ url: `${company.url}${path}` }));
}
