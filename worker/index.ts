import "tsconfig-paths/register";

import { Multer } from "multer";
import { loadConfig } from "@blueprint/shared/utils";
loadConfig(__dirname); // Load worker/.env last
loadConfig(__dirname, "..", "shared"); // Load shared/.env

import { connectToDatabase } from "@blueprint/shared/config/databaseConfig";
import { initVault } from "@blueprint/backend/api/config/vaultConfig";
import { initBullMQInstance } from "@blueprint/worker/api/config/bullMQConfig";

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
    console.log("Worker started from application level");
  })
  .catch((error) => {
    console.log(error);
  });
