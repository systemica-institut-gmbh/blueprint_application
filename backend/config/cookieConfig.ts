import {
  addConfig,
  setConfig,
} from "@blueprint/shared/config/cookies/cookieConfig";

addConfig("backend", {
  mandatoryCookies: ["cookieConsent", "sessionID"],
  cookieExpirationMs: 7200 * 1000, // 2 hours
  secure: process.env.NODE_ENV === "production", // Only secure cookies in production
  sameSite: "lax", // Lax SameSite for backend cookies
  cookiePolicies: {
    essential: [
      {
        name: "XSRF-TOKEN",
        purpose: "Used to prevent cross-site request forgery.",
        expirationMs: 1000 * 60 * 60 * 24 * 365, // 1 year
      },
      {
        name: "session-id",
        purpose: "Used to identify the user's session.",
        expirationMs: 1000 * 60 * 60 * 24 * 365, // 1 year
      },
      {
        name: "accessToken",
        purpose: "Used to identify the user's access token.",
        expirationMs: 1000 * 60 * 60 * 24 * 365, // 1 year
      },
      {
        name: "refreshToken",
        purpose: "Used to identify the user's refresh token.",
        expirationMs: 1000 * 60 * 60 * 24 * 365, // 1 year
      },
    ],
    external: [
      {
        name: "Google Analytics",
        purpose: "Used to track user behavior on the website.",
        expirationMs: 1000 * 60 * 60 * 24 * 365, // 1 year
      },
    ],
  }
});

setConfig("backend");
