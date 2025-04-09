import {
  addConfig,
  setConfig,
  updateConfig,
} from "@blueprint/shared/config/cookieConfig";

addConfig("backend", {
  mandatoryCookies: ["cookieConsent", "sessionID"],
  cookieExpirationMs: 7200 * 1000, // 2 hours
  secure: process.env.NODE_ENV === "production", // Only secure cookies in production
  sameSite: "lax", // Lax SameSite for backend cookies
});

setConfig("backend");
