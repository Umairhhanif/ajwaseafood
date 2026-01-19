import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.ajwafoodsent.com',
      },
      {
        protocol: 'https',
        hostname: 'ajwafoodsent.com',
      },
    ],
  },
};

export default nextConfig;
