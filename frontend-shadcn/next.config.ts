import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    turbo: {
      root: "..",
      resolveAlias: {
        "@blueprint/frontend-shadcn/*": "../blueprint/frontend-shadcn/*",
      },
    },
    optimizePackageImports: ["../blueprint/frontend-shadcn/*"],
  },
};

export default nextConfig;
