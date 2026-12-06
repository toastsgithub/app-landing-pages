import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/", destination: "/snowtrace/zh", permanent: false },
      { source: "/snowtrace", destination: "/snowtrace/zh", permanent: false },
    ];
  },
};

export default nextConfig;
