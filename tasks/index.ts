import { loadConfig } from "@blueprint/shared/utils";
import { notFoundHandler, globalErrorHandler } from "@blueprint/shared/middleware/error.middleware";
// Load environment variables from .env file
loadConfig(__dirname, "..", "shared");
loadConfig(__dirname);

import "tsconfig-paths/register";
import express from "express";
import morgan from "morgan";
import { router } from "./api/routes/index";
import { router as webhookRoutes } from "./api/routes/webhookRoutes";
import {
  authMiddleware,
  loggingMiddleware,
  apiLimiter,
} from "@blueprint/shared/middleware";
import { initBullMQ } from "@blueprint/shared/config";
import { asymmetricAuthMiddleware } from "@blueprint/shared/middleware";
import logger, { LoggerStream } from "@blueprint/shared/utils/logger";

const app = express();

app.use(express.json());

// app.use(
//   authMiddleware([
//     "/webhooks/payment/events",
//     "/api/testing",
//     "/api/email/send-email",
//   ])
// );
app.use(asymmetricAuthMiddleware([]));

app.use(morgan("combined", { stream: new LoggerStream() }));

// initialize BullMQ
initBullMQ();

// Apply rate limiter to all /api/ routes
app.use("/api/", apiLimiter);

app.use("/api", router);
app.use("/webhooks", webhookRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

const port = process.env.PORT || 5000;

app.listen(port, () => logger.info("Server is running on port", port));
