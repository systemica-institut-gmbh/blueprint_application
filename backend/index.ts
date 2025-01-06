import { loadConfig } from "@blueprint/shared/utils";

// Load .env files in the desired order
loadConfig(__dirname); // Load backend/.env last
loadConfig(__dirname, "..", "shared"); // Load shared/.env second

import express from "express";
import path from "path";
import cors from "cors";
import bodyParser from "body-parser";
import { connectToDatabase } from "@blueprint/shared/config";
import {
  apiLimiter,
  loggingMiddleware,
  authMiddleware,
} from "@blueprint/shared/middleware";
import { initBullMQInstance } from "@blueprint/backend/api/config/bullMQConfig";
import { listenEmailBoxProcessor } from "@blueprint/backend/api/processors/email/listenEmailBoxProcessor";
import { seedInitialData } from "./api/config/seedInitialDataConfig";
import { initVault } from "@blueprint/backend/api/config/vaultConfig";
import cookieParser from "cookie-parser";
import { exec } from "child_process";
import logger, { LoggerStream } from "@blueprint/shared/utils/logger";
import morgan from "morgan";
import { router } from "api/routes";
import { notFoundHandler, globalErrorHandler } from "@blueprint/shared/middleware/error.middleware";

const app = express();

// Handle SIGUSR1 signal
process.on("SIGUSR1", () => {
  exec("lsof -ti:4000 | xargs kill -9", (err) => {
    if (err) {
      console.error(`Error killing existing process: ${err}`);
      return;
    }

    // Now restart the application
    exec("npm restart", (err) => {
      if (err) {
        console.error(`Error restarting backend process: ${err}`);
        return;
      }
      console.log("Backend process restarted successfully.");
      process.exit(0);
    });
  });
});

// Middleware to parse JSON bodies
app.use(bodyParser.json());

// Middleware to parse URL-encoded bodies
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware to parse cookies
app.use(cookieParser());

// Middleware to use the logger stream
if (process.env.NODE_ENV === "development") {
  app.use(morgan("combined", { stream: new LoggerStream() }));
}
// Use the request logger middleware globally
// app.use(loggingMiddleware);

// Apply rate limiter to all /api/ routes
app.use("/api/", apiLimiter);

const allowUrls = process.env.ALLOW_ORIGINS || "[]"; // Ensure allowUrls is always a string
// Parse the ALLOW_ORIGINS string from the .env file
const allowedOrigins: string[] = JSON.parse(allowUrls);

const corsOptions = {
  origin: (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true); // Allow the request
    } else {
      callback(new Error("Not allowed by CORS")); // Reject the request
    }
  },
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE", // Allow these HTTP methods
  credentials: true, // Enable passing cookies, authorization headers, etc.
};

app.use(cors(corsOptions));

// Trust proxy setting to handle 'X-Forwarded-For' header correctly
app.set("trust proxy", 1);

// Serve static files from the "public" directory
app.use("/uploads", express.static(path.join(__dirname, "public", "uploads")));

// Log all incoming requests
app.use("*", (req, res, next) => {
  console.log("blueprint API.");
  next();
});

// Use middleware to validate token and pass routes in params which you want to exclude
app.use(
  authMiddleware([
    "/api/auth/register",
    "/api/auth/login",
    "/api/password/forgotPassword",
    "/api/password/resetPassword",
    "/api/totp/validateOtp",
    "/api/cms/getAllByPageType",
    "/api/cms/getByUrlTxt",
    "/api/cms/getHomePage",
    "/api/cookie/delete-all",
    "/api/cookie/set-necessary",
    "/api/ticket/createNewTicket",
    "/api/fileSanitation/getSanitationToken",
    "/api/cookie/set",
    "/api/contact/create",
  ])
);

initBullMQInstance();
// Listen to Mailbox using IMAP for Ticket System
if (process.env.NODE_ENV === "production") {
  
}
listenEmailBoxProcessor();
// Initializating vault
initVault();

// Connect to the database
connectToDatabase(process.env.NODE_ENV !== "test" ? seedInitialData : () => {})
  .then(() => {
    // Use the routes with the "/api" prefix
    app.use("/api", router);

    // app.use(notFoundHandler);
    app.use(globalErrorHandler);

    // Start the server
    if (process.env.NODE_ENV !== "test") {
      app.listen(4000, () => console.log(`Listening on port 4000`));
    }
  })
  .catch((error) => {
    logger.error("Failed to connect to the database:", error);
  });

export default app;
