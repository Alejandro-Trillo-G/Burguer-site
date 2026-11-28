import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // 90 é usado na foto principal para preservar os detalhes.
  images: { qualities: [75, 90] },
};

export default nextConfig;
