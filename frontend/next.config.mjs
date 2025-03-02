import path from "path";

const basePath = process.cwd();

const nextConfig = {
  reactStrictMode: process.env.NODE_ENV === "development",
  // Enable external directory usage
  experimental: {
    externalDir: true,
  },

  webpack: (config, { isServer }) => {
    // Existing aliases
    config.resolve.alias = {
      ...config.resolve.alias,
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
        source: "/password-reset/:path*",
        destination: "/blueprintPages/passwordReset/:path*",
      },

      // ✅ Exact static paths first
      {
        source: "/manage-cookie",
        destination: "/blueprintPages/manageCookie",
      },
      { source: "/aktuelles", destination: "/blueprintPages/helpNews" },
      { source: "/hilfe", destination: "/blueprintPages/helpNews" },

      // ✅ Appointment routes (more specific)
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

      // ✅ CMS editing (more specific first)
      {
        source: "/app/cms/edit/settings/:pageId*",
        destination: "/blueprintPages/admin/cms/edit/:pageId*",
      },
      {
        source: "/app/cms/edit/:pageId*",
        destination: "/blueprintPages/admin/cms/edit/:pageId*",
      },

      // ✅ User settings (specific routes before general)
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

      {
        source: "/app/external-user/:path*",
        destination: "/blueprintPages/admin/externalUser/:path*",
      },

      // ✅ Scheduling & Services
      {
        source: "/app/scheduling/:path*",
        destination: "/blueprintPages/admin/scheduling/:path*",
      },
      {
        source: "/scheduling/:path*",
        destination: "/blueprintPages/scheduling/:path*",
      },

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

      // ✅ Catch-all: `/app/:path*` should always be last
      { source: "/app/:path*", destination: "/blueprintPages/admin/:path*" },

      { source: "/:path*", destination: "/blueprintPages/:path*" },

      // ✅ CMS general pages
      {
        source: "/admin/cms/:pageType/:id*",
        destination: "/blueprintPages/admin/cms/:pageType/:id*",
      },
    ];
  },
};

export default nextConfig;
