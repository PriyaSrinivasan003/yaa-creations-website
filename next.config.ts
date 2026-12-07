import type { NextConfig } from "next";
import { posts } from "./src/lib/posts";
import { services } from "./src/lib/site";

// Old WordPress URLs, kept working so search rankings and bookmarks survive the move.
const moved: [string, string][] = [
  ["/leading-software-development-company", "/about"],
  ["/software-development-services", "/services"],
  ["/contact-us", "/contact"],
  ["/blog-software-development-trends-2025", "/insights"],
  ["/privacy-policy-2", "/privacy-policy"],
  ...services.map((s): [string, string] => [`/${s.slug}`, `/services/${s.slug}`]),
  ...posts.map((p): [string, string] => [`/${p.slug}`, `/insights/${p.slug}`]),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
