import path from "path";

const basePath = process.cwd();

export default {
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@blueprint/frontend": path.resolve(basePath, "../blueprint/frontend"),
    };
    return config;
  },
};
