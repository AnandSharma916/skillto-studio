import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: __dirname },
  // Everything in public/ is already sized and compressed WebP, so it is served as is instead of being resized on request.
  images: { unoptimized: true },
  // The live site opens only the home page for now: every other page leads back to it. All pages still work locally.
  // Paths with a dot are pictures in public/ and stay reachable. Delete this block to open the other pages.
  redirects: async () => process.env.VERCEL_ENV === "production"
    ? ["/:page(about|clients|contact|services|work)", "/:page(about|clients|contact|services|work)/:rest((?!.*\\.).*)"]
      .map((source) => ({ source, destination: "/", permanent: false }))
    : [],
};

export default nextConfig;
