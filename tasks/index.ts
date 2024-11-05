import { loadConfig } from "@blueprint/shared/utils";
// Load environment variables from .env file
loadConfig(__dirname, "..", "shared");
loadConfig(__dirname);

import "tsconfig-paths/register";
import express from "express";;
import { router } from "@blueprint/tasks/api/routes/index";
import { webhookRoutes } from "@blueprint/tasks/api/routes/webhookRoutes";
import { authMiddleware, loggingMiddleware, apiLimiter } from "@blueprint/shared/middleware";
import { initBullMQ } from "@blueprint/shared/config";

const app = express();

app.use(express.json());

app.use(authMiddleware(["/webhooks/payment/events"]));

app.use(loggingMiddleware);

// initialize BullMQ
initBullMQ();

// Apply rate limiter to all /api/ routes
app.use("/api/", apiLimiter);

app.use("/api", router);
app.use("/webhooks", webhookRoutes);

const port = process.env.PORT || 5000;

app.listen(port, () => console.log("Server is running on port", port));
