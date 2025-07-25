import { loadConfig } from "@blueprint/shared/utils/env/loadConfig";
loadConfig(__dirname); // Load worker/.env last
loadConfig(__dirname, "..", "shared"); // Load shared/.env

import { initVault } from "@blueprint/shared/processors/vault/initVaultProcessor";
import { connectToDatabase } from "@blueprint/shared/config/db/databaseConfig";
import { initBullMQInstance } from "@blueprint/worker/config/bullMQConfig";
import { scheduleRecurringJobs } from "@blueprint/worker/config/recurringJobsConfig";
import logger from "@blueprint/shared/utils/logging/logger";
import "@shared/config/email/emailConfig";
import { loadModels } from "@blueprint/shared/utils/db/loadModels";

declare global {
  namespace Express {
    interface Request {
      file?: Multer.File;
    }
  }
}

(async () => {
  // Initializing vault
  // await initVault();
  // Load models
  await loadModels();
  // Connect to database
  await connectToDatabase();
  // Connect to bullMQ
  await initBullMQInstance();
  // Schedule recurring jobs
  await scheduleRecurringJobs();

  logger.info("Worker started successfully");
})();
