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
      "@blueprint/frontend": path.resolve(basePath, "../blueprint/frontend"),
      "@blueprint/shared": path.resolve(basePath, "../blueprint/shared"),
      "@maintenance": path.resolve(basePath, "../maintenance"),
      "@/*": path.resolve(basePath, "frontend/*"),
      "@blueprint/frontend/constants": path.resolve(
        basePath,
        "frontend/constants/*"
      ),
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
        destination: "/blueprintPages/passwordReset/:path*",
      },
      { source: "/manage-cookie", destination: "/blueprintPages/manageCookie" },
      { source: "/aktuelles", destination: "/blueprintPages/helpNews" },
      { source: "/hilfe", destination: "/blueprintPages/helpNews" },

      // 🔹 Appointment & Scheduling Routes
      {
        source: "/appointment/confirmed/:token",
        destination: "/blueprintPages/scheduling/appointment/confirmed/:token",
      },
      {
        source: "/appointment/reschedule/:token",
        destination: "/blueprintPages/scheduling/appointment/reschedule/:token",
      },
      {
        source: "/appointment/cancellation/:token",
        destination:
          "/blueprintPages/scheduling/appointment/cancellation/:token",
      },
      {
        source: "/scheduling/:path*",
        destination: "/blueprintPages/scheduling/:path*",
      },

      // 🔹 User Settings Routes
      {
        source: "/app/user-settings/2fa",
        destination: "/blueprintPages/admin/userSettings/twoFA",
      },
      {
        source: "/app/user-settings/change-login",
        destination: "/blueprintPages/admin/userSettings/changeLogin",
      },
      {
        source: "/app/user-settings/kontakDaten",
        destination: "/blueprintPages/admin/userSettings/kontakDaten",
      },
      {
        source: "/app/user-settings",
        destination: "/blueprintPages/admin/userSettings",
      },

      // 🔹 External Users & Admin Settings
      {
        source: "/app/external-user/:path*",
        destination: "/blueprintPages/admin/externalUser/:path*",
      },
      {
        source: "/app/scheduling/:path*",
        destination: "/blueprintPages/admin/scheduling/:path*",
      },

      // 🔹 Ticket Routes
      {
        source: "/tickets/:path*",
        destination: "/blueprintPages/tickets/:path*",
      },
      {
        source: "/tickets/create-ticket/:path*",
        destination: "/blueprintPages/tickets/createTicket/:path*",
      },
      {
        source: "/tickets/time-evaluation/:path*",
        destination: "/blueprintPages/tickets/timeEvaluation/:path*",
      },

      // 🔹 CMS Routes (Specific First)
      {
        source: "/app/cms/edit/settings/:pageId*",
        destination: "/blueprintPages/admin/cms/edit/:pageId*",
      },
      {
        source: "/app/cms/edit/:pageId*",
        destination: "/blueprintPages/admin/cms/edit/:pageId*",
      },
      {
        source: "/:pageType(blog|help|n)/:id*",
        destination: "/blueprintPages/admin/cms/:pageType/:id*",
      },
      { source: "/:path*", destination: "/blueprintPages/:path*" },

      // 🔹 Catch-All Routes (Always Last)
      { source: "/app/:path*", destination: "/blueprintPages/admin/:path*" },
    ];
  },
};

export default nextConfig;
