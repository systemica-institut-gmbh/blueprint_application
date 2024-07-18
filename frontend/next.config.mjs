import path from "path";

const basePath = process.cwd();

const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    // Resolve aliases
    config.resolve.alias = {
      ...config.resolve.alias,
      "@blueprint/frontend/*": path.resolve(
        basePath,
        "../blueprint/frontend/*"
      ),
      "@shared/*": path.resolve(basePath, "../blueprint/shared/*"),
      "@/*": path.resolve(basePath, "frontend/*"),
      // Ensure both projects use the same React instance
      react: path.resolve(basePath, "node_modules/react"),
      "react-dom": path.resolve(basePath, "node_modules/react-dom"),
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
