import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    turbo: {
      root: "..",
      resolveAlias: {
        "@blueprint/frontend-shadcn/*": "../blueprint/frontend-shadcn/*",
        "@tanstack/react-query":
          "../blueprint/frontend-shadcn/node_modules/@tanstack/react-query",
        "@blueprint/shared/*": "../blueprint/shared/*",
        "@shared/*": "../shared/*",
      },
    },
    optimizePackageImports: ["../blueprint/frontend-shadcn/*"],
  },
};

export default nextConfig;
