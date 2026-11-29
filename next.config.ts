import type { NextConfig } from "next";

import { THUMBNAIL_HOST } from "./src/features/books/constants/image";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: THUMBNAIL_HOST, pathname: "/thumb/**" }],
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
