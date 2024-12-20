import { Multer } from "multer";
import { loadConfig } from "@blueprint/shared/utils";
// Load environment variables from .env file
loadConfig(__dirname, "..", "shared");

import "tsconfig-paths/register";

declare global {
  namespace Express {
    interface Request {
      file?: Multer.File
    }
  }
}

import { initBullMQInstance } from "@blueprint/worker/api/config/bullMQConfig";

// Connect to bullMQ
initBullMQInstance();

console.log("Worker started from application level");
