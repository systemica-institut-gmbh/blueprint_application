import "tsconfig-paths/register";

import { Multer } from "multer";
import { loadConfig } from "@blueprint/shared/utils";
import { connectToDatabase } from "@blueprint/shared/config/databaseConfig";
// Load environment variables from .env file
loadConfig(__dirname, "..", "shared");

declare global {
  namespace Express {
    interface Request {
      file?: Multer.File;
    }
  }
}

import { initBullMQInstance } from "@blueprint/worker/api/config/bullMQConfig";

// Connect to bullMQ
connectToDatabase()
  .then(() => {
    initBullMQInstance();
    console.log("Worker started from application level");
  })
  .catch((error) => {
    console.log(error);
  });
