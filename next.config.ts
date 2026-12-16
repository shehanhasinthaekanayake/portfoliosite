import type { NextConfig } from "next";

// The GitHub Actions workflow sets NEXT_PUBLIC_BASE_PATH from actions/configure-pages
// (for example "/portfoliosite"). Local builds and user sites use an empty prefix.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
