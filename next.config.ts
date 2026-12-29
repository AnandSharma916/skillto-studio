import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: __dirname },
  // Everything in public/ is already sized and compressed WebP, so it is served as is instead of being resized on request.
  images: { unoptimized: true },
};

export default nextConfig;
