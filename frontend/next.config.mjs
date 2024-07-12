import path from "path";

const basePath = process.cwd();

const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    // Resolve aliases
    config.resolve.alias = {
      ...config.resolve.alias,
      "@/blueprint": path.resolve(basePath, "../blueprint/frontend"),
      "@/*": path.resolve(basePath, "frontend/*"),
      // Add more aliases as needed
    };

    // Configure TypeScript loader
    config.module.rules.push({
      test: /\.(ts|tsx)$/,
      use: {
        loader: "babel-loader",
        options: {
          presets: ["next/babel"],
        },
      },
    });

    return config;
  },
};

export default nextConfig;
