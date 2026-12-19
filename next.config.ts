import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  outputFileTracingRoot: path.join(import.meta.dirname),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
