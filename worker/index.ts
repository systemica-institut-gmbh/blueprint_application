import "tsconfig-paths/register";

import { Multer } from "multer";
import { loadConfig } from "@blueprint/shared/utils";
loadConfig(__dirname); // Load worker/.env last
loadConfig(__dirname, "..", "shared"); // Load shared/.env

import { connectToDatabase } from "@blueprint/shared/config/databaseConfig";
import { initVault } from "@blueprint/shared/processors/vault/initVaultProcessor";
import { initBullMQInstance } from "@blueprint/worker/api/config/bullMQConfig";
import logger from "@blueprint/shared/utils/logger";

// Load environment variables from .env file

declare global {
  namespace Express {
    interface Request {
      file?: Multer.File;
    }
  }
}

// Initializing vault
initVault();

// Connect to bullMQ
connectToDatabase()
  .then(() => {
    initBullMQInstance();
    logger.info("Worker started from application level");
  })
  .catch((error) => {
    logger.error(error);
  });
