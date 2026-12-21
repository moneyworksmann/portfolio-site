import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray package-lock.json in the home folder otherwise confuses root detection.
  turbopack: { root: __dirname },
  // The About page was folded into the home page.
  async redirects() {
    return [{ source: "/about", destination: "/#experience", permanent: true }];
  },
};

export default nextConfig;
