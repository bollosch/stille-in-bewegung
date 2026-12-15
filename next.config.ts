import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Bilder aus Prismic und (nur für Platzhalter) von Unsplash.
    remotePatterns: [
      new URL("https://images.prismic.io/**"),
      new URL("https://images.unsplash.com/**"),
    ],
  },
};

export default nextConfig;
