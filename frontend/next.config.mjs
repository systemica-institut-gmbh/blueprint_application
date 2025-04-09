import path from "path";

const basePath = process.cwd();

const nextConfig = {
  reactStrictMode: process.env.NODE_ENV === "development",
  experimental: { externalDir: true },

  // ✅ Ensure proper transpilation of @mdxeditor/editor
  transpilePackages: ["@mdxeditor/editor"],

  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@mdxeditor/editor": path.resolve(
        basePath,
        "node_modules/@mdxeditor/editor"
      ), // ✅ Ensures correct resolution
      "@blueprint/frontend/constants": path.resolve(
        basePath,
        "../frontend/constants"
      ),
      "@blueprint/frontend": path.resolve(basePath, "../blueprint/frontend"),
      "@blueprint/shared": path.resolve(basePath, "../blueprint/shared"),
      "@maintenance": path.resolve(basePath, "../maintenance"),
      "@/*": path.resolve(basePath, "frontend/*"),
    };

    // Configure TypeScript loader
    config.module.rules.push({
      test: /\.(ts|tsx)$/,
      use: { loader: "babel-loader", options: { presets: ["next/babel"] } },
    });

    return config;
  },

  async rewrites() {
    return [
      // 🔹 Static & Authentication Routes
      {
        source: "/password-reset/:path*",
        destination: "/passwordReset/:path*",
      },
      { source: "/manage-cookie", destination: "/manageCookie" },
      { source: "/aktuelles", destination: "/helpNews" },
      { source: "/hilfe", destination: "/helpNews" },

      // 🔹 Appointment & Scheduling Routes
      {
        source: "/appointment/confirmed/:token",
        destination: "/scheduling/appointment/confirmed/:token",
      },
      {
        source: "/appointment/reschedule/:token",
        destination: "/scheduling/appointment/reschedule/:token",
      },
      {
        source: "/appointment/cancellation/:token",
        destination: "/scheduling/appointment/cancellation/:token",
      },
      {
        source: "/scheduling/:path*",
        destination: "/scheduling/:path*",
      },

      // 🔹 User Settings Routes
      {
        source: "/app/user-settings/2fa",
        destination: "/admin/userSettings/twoFA",
      },
      {
        source: "/app/user-settings/change-login",
        destination: "/admin/userSettings/changeLogin",
      },
      {
        source: "/app/user-settings/kontakDaten",
        destination: "/admin/userSettings/kontakDaten",
      },
      {
        source: "/app/user-settings",
        destination: "/admin/userSettings",
      },

      // 🔹 External Users & Admin Settings
      {
        source: "/app/external-user/:path*",
        destination: "/admin/externalUser/:path*",
      },
      {
        source: "/app/scheduling/:path*",
        destination: "/admin/scheduling/:path*",
      },

      // 🔹 Ticket Routes
      {
        source: "/tickets/:path*",
        destination: "/tickets/:path*",
      },
      {
        source: "/tickets/create-ticket/:path*",
        destination: "/tickets/createTicket/:path*",
      },
      {
        source: "/tickets/time-evaluation/:path*",
        destination: "/tickets/timeEvaluation/:path*",
      },

      // 🔹 CMS Routes (Specific First)
      {
        source: "/app/cms/edit/settings/:pageId*",
        destination: "/admin/cms/edit/:pageId*",
      },
      {
        source: "/app/cms/edit/:pageId*",
        destination: "/admin/cms/edit/:pageId*",
      },
      {
        source: "/:pageType(blog|help|n)/:id*",
        destination: "/admin/cms/:pageType/:id*",
      },
      { source: "/:path*", destination: "/:path*" },

      // 🔹 Catch-All Routes (Always Last)
      { source: "/app/:path*", destination: "/admin/:path*" },
    ];
  },
};

export default nextConfig;
