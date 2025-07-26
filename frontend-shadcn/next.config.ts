import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    root: path.join(__dirname, ".."),
    resolveAlias: {
      "@blueprint/frontend-shadcn/*": "../blueprint/frontend-shadcn/*",
      "@tanstack/react-query":
        "../blueprint/frontend-shadcn/node_modules/@tanstack/react-query",
      "@blueprint/shared/*": "../blueprint/shared/*",
      "@shared/*": "../shared/*",
    },
  },
  experimental: {
    optimizePackageImports: ["../blueprint/frontend-shadcn/*"],
  },
};

export default nextConfig;
