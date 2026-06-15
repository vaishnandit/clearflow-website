import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/clearflow',
  assetPrefix: '/clearflow',
};

export default nextConfig;
