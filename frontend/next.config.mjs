import path from "path";

const basePath = process.cwd();

const nextConfig = {
  reactStrictMode: process.env.NODE_ENV === "development" ? true : false,
  webpack: (config, { isServer }) => {
    // Resolve aliases
    config.resolve.alias = {
      ...config.resolve.alias,
      "@blueprint/frontend": path.resolve(basePath, "../blueprint/frontend"),
      "@blueprint/shared": path.resolve(basePath, "../blueprint/shared"),
      "@maintenance": path.resolve(basePath, "../maintenance"),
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
  async rewrites() {
    return [
      {
        source: "/password-reset",
        destination: "/passwordReset",
      },
      {
        source: "/aktuelles",
        destination: "/hilfeAktuelles",
      },
      {
        source: "/hilfe",
        destination: "/hilfeAktuelles",
      },
      {
        source: "/checkout/:id",
        destination: "/checkout/:id",
      },
      {
        source: "/appointment/confirmed/:token",
        destination: "/scheduling/appointment/confirmed/:token",
      },
      {
        source: "/appointment/reschedule/:token",
        destination: "/scheduling/appointment/reschedule/:token",
      },
      {
        source: "/appointment/cancellation/:id",
        destination: "/scheduling/appointment/cancellation/:id",
      },
      {
        source: "/app/user-settings",
        destination: "/app/userSettings",
      },
      {
        source: "/app/user-settings/kontakDaten",
        destination: "/app/userSettings/kontakDaten",
      },
      {
        source: "/app/user-settings/2fa",
        destination: "/app/userSettings/twoFA",
      },
      {
        source: "/app/user-settings/change-login",
        destination: "/app/userSettings/changeLogin",
      },
      {
        source: "/app/cms/edit/:pageId*",
        destination: "/app/cms/edit/:pageId*",
      },
      {
        source: "/app/cms/edit/settings/:pageId*",
        destination: "/app/cms/edit/:pageId*",
      },
      {
        source: "/app/scheduling/services/:path*",
        destination: "/app/scheduling/services/:path*",
      },
      {
        source: "/scheduling/:path*",
        destination: "/scheduling/:path*",
      },
      {
        source: "/app/tickets/:id",
        destination: "/app/tickets/:id",
      },
      {
        source: "/app/products/edit/:id",
        destination: "/app/products/edit/:id",
      },
      {
        source: "/app/external-user/:path*",
        destination: "/app/externalUser/:path*",
      },
      {
        source: "/:pageType/:id*",
        destination: "/app/cms/:pageType/:id*",
      },
    ];
  },
};

export default nextConfig;
