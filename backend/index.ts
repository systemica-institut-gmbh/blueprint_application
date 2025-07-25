import { loadConfig } from "@blueprint/shared/utils/env/loadConfig";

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
import { RedisStore } from "connect-redis";

import { connectToDatabase } from "@blueprint/shared/config/db/databaseConfig";
import { initBullMQ } from "@blueprint/shared/config/bullMq/bullMQConfig";
import { initRedisClient } from "@blueprint/shared/config/db/redisConfig";
import { apiLimiter } from "@blueprint/shared/middleware/security/rateLimiterMiddleware";
import { authMiddleware } from "@blueprint/shared/middleware/security/newAuthMiddleware";
import { maintenanceMiddleware } from "@blueprint/shared/middleware/maintenance/maintenanceMiddleware";
import { cookieMiddleware } from "@blueprint/shared/middleware/cookie/cookieMiddleware";
import { listenTicketReplyProcessor } from "@blueprint/backend/api/processors/ticket/listenTicketReplyProcessor";
import { initVault } from "@blueprint/shared/processors/vault/initVaultProcessor";
import {
  notFoundHandler,
  globalErrorHandler,
} from "@blueprint/shared/middleware/error/errorMiddleware";
import { seedInitialDataProcessor } from "./api/processor/seeders/seedInitialDataProcessor";
import logger, { LoggerStream } from "@blueprint/shared/utils/logging/logger";
import { router } from "./api/routes";
import { traceMiddleware } from "@blueprint/shared/middleware/logging/requestTracingMiddleware";
// import { initRequestTracing } from "@blueprint/shared/utils/logging/OTelInstrumentation";
import { initSwaggerUI } from "./api/middleware/swaggerMiddleware";
import "./config/pdfConfig";
import "@shared/config/email/emailConfig";
import { excludedRoutes } from "./api/routes/excludedRoutes";

const app = express();

// initRequestTracing();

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

// Initialize Redis client for sessions
const redisClient = initRedisClient();

// Middleware to parse sessions
app.use(
  session({
    store: new RedisStore({ client: redisClient }),
    secret: process.env.SESSION_SECRET || "your-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      httpOnly: true, // Prevent client-side JavaScript from accessing the cookie
      maxAge: 1000 * 60 * 60 * 24, // 24 hours
    },
  })
);

// Middleware to parse cookies
app.use(cookieParser(process.env.COOKIE_SECRET || "your-cookie-secret"));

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
  // await initVault();

  // Connect to the database
  await connectToDatabase(seedInitialDataProcessor);

  // Initialize and mount Swagger UI
  try {
    if (process.env.NODE_ENV !== "production") {
      const swaggerRouter = await initSwaggerUI();
      // Mount the swagger router at the api-docs path
      app.use("/api-docs", swaggerRouter);
      logger.info(`Swagger UI mounted at /api-docs`);
    } else {
      logger.info("Swagger UI is disabled in production");
    }
  } catch (error) {
    logger.error(`Failed to initialize Swagger UI: ${error}`);
  }

  // Use middleware to validate token and pass
  app.use(authMiddleware(excludedRoutes));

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
