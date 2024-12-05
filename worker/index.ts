import { Multer } from "multer";
import { loadConfig } from "@blueprint/shared/utils";
// Load environment variables from .env file
loadConfig(__dirname, "..", "shared");
loadConfig(__dirname);

import "tsconfig-paths/register";

declare global {
  namespace Express {
    namespace Multer {
      /** Object containing file metadata and access information. */
      interface File extends Multer.File {}
    }
  }
}

import { initBullMQInstance } from "@blueprint/worker/api/config/bullMQConfig";

// Connect to bullMQ
initBullMQInstance();

console.log("Worker started from application level");
