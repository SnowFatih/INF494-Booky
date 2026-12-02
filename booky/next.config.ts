import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents / partialPrefetching désactivés : fonctionnalités
  // avancées non nécessaires ici, qui imposeraient <Suspense> autour de
  // chaque hook client (usePathname, useParams).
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
