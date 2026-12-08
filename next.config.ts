import type { NextConfig } from "next";

// Static media is pre-built (see src/lib/imageLoader.ts); cache it on the CDN and in browsers.
const mediaCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    deviceSizes: [390, 480, 780, 960, 1600],
    imageSizes: [240],
    qualities: [75],
  },
  headers() {
    return [
      { source: "/work/:path*", headers: mediaCache },
      { source: "/img/:path*", headers: mediaCache },
      { source: "/reels/:path*", headers: mediaCache },
    ];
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
