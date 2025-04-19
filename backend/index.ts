import { loadConfig } from "@blueprint/shared/utils";

// Load .env files in the desired order
loadConfig(__dirname); // Load backend/.env last
loadConfig(__dirname, "..", "shared"); // Load shared/.env second

import express from "express";
import path from "path";
import cors, { CorsOptions } from "cors";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import { exec } from "child_process";
import morgan from "morgan";
import session from "express-session";

import { connectToDatabase, initBullMQ } from "@blueprint/shared/config";
import {
  apiLimiter,
  // authMiddleware,
  authMiddleware,
  maintenanceMiddleware,
  cookieMiddleware,
  // refreshMiddleware,
} from "@blueprint/shared/middleware";
import { listenTicketReplyProcessor } from "@blueprint/backend/api/processors/ticket/listenTicketReplyProcessor";
import { initVault } from "@blueprint/shared/processors/vault/initVaultProcessor";
import {
  notFoundHandler,
  globalErrorHandler,
} from "@blueprint/shared/middleware/errorMiddleware";
import { seedInitialDataProcessor } from "api/processor/seeders/seedInitialDataProcessor";
import logger, { LoggerStream } from "@blueprint/shared/utils/logger";
import { router } from "./api/routes";
import { traceMiddleware } from "@blueprint/shared/middleware/requestTracingMiddleware";
import { initRequestTracing } from "@blueprint/shared/utils/OTelInstrumentation";
import "./config/pdfConfig";
import "./config/emailConfig";

const app = express();

initRequestTracing();

// Handle SIGUSR1 signal
process.on("SIGUSR1", () => {
  exec("lsof -ti:4000 | xargs kill -9", (err) => {
    if (err) {
      logger.error(`Error killing existing process: ${err}`);
      return;
    }

    // Now restart the application
    exec("npm restart", (err) => {
      if (err) {
        logger.error(`Error restarting backend process: ${err}`);
        return;
      }
      logger.info("Backend process restarted successfully.");
      process.exit(0);
    });
  });
});

// Use the maintenance mode middleware globally
app.use(maintenanceMiddleware);

// Middleware to parse JSON bodies
app.use(bodyParser.json());

// Middleware to parse URL-encoded bodies
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware to parse sessions
app.use(
  session({
    secret: process.env.SESSION_SECRET || "your-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      httpOnly: true, // Prevent client-side JavaScript from accessing the cookie
    },
  })
);

// Middleware to parse cookies
app.use(cookieParser());

app.use(cookieMiddleware);

// Middleware to use the logger stream
app.use(morgan("combined", { stream: new LoggerStream() }));

// Middleware to use trace from OpenTel
app.use(traceMiddleware);

// Apply rate limiter to all /api/ routes
app.use("/api/", apiLimiter);

const allowUrls = process.env.ALLOW_ORIGINS || "[]"; // Ensure allowUrls is always a string
// Parse the ALLOW_ORIGINS string from the .env file
const allowedOrigins: string[] = JSON.parse(allowUrls);

const corsOptions: CorsOptions = {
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
  allowedHeaders: ["Content-Type", "x-access-token", "Authorization"],
  exposedHeaders: ["x-access-token"],
};

app.use(cors(corsOptions));

// Trust proxy setting to handle 'X-Forwarded-For' header correctly
app.set("trust proxy", 1);

// Serve static files from the "public" directory
app.use("/uploads", express.static(path.join(__dirname, "public", "uploads")));

// Log all incoming requests
app.use("*", (req, res, next) => {
  logger.info("blueprint API.");
  next();
});

// routes params which you want to exclude
const excludedRoutes = [
  "/api/auth/signup/otp",
  "/api/auth/signup/verify-otp",
  "/api/auth/passkey/signup-options",
  "/api/auth/passkey/signin-options",
  "/api/auth/signup",
  "/api/auth/signup/email",
  "/api/auth/signup/google",
  "/api/auth/google/redirect",
  "/api/auth/google",
  "/api/auth/auth-options",
  "/api/auth/signin/email",
  "/api/auth/recovery/codes",
  "/api/auth/signin/first-factor",
  "/api/auth/signin/second-factor",
  "/api/password/forgotPassword",
  "/api/password/resetPassword",
  "/api/totp/validateOtp",
  "/api/cms/getAllByPageType",
  "/api/cms/getByUrlTxt",
  "/api/cms/getHomePage",
  "/api/cookies/delete-all",
  "/api/cookies/set-necessary",
  "/api/ticket/createNewTicket",
  "/api/fileSanitation/getSanitationToken",
  "/api/cookies/set",
  "/api/contact/create",
  "/api/user/getById",
  "/api/calDav/getEvents/creator/:creatorId",
  "/api/calDav/getEvent/:calDavId",
  "/api/externalUser/getCipher",
  "/api/externalUser/getDataByCipher",
  "/api/calDav/createAppointmentBooking",
  "/api/calDav/getAvailableSlotsByDate",
  "/api/calDav/getBookingDataByToken/:token",
  "/api/calDav/updateAppointmentBooking",
  "/api/calDav/deleteAppointmentBooking/:token",
];

// Use middleware to validate token and pass
app.use(authMiddleware(excludedRoutes));
// app.use(refreshMiddleware(excludedRoutes));

// Listen to Mailbox using IMAP for Ticket System
if (process.env.NODE_ENV === "production") {
}
(async () => {
  // initialize BullMQ
  const bull = initBullMQ();

  // fetching all queues
  await bull.fetchQueuesFromRedis();

  listenTicketReplyProcessor();
  // Initializing vault
  await initVault();

  // Connect to the database
  await connectToDatabase(seedInitialDataProcessor);
  // Use the routes with the "/api" prefix
  app.use("/api", router);

  app.get("/health", (req, res) => {
    res.send("OK");
  });

  app.use(notFoundHandler);
  app.use(globalErrorHandler);

  // Start the server
  if (process.env.NODE_ENV !== "test") {
    app.listen(4000, () => logger.info(`Listening on port 4000`));
  }
})();

export default app;
