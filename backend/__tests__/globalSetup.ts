import { seedInitialDataProcessor } from "@blueprint/backend/api/processors/seeders/seedInitialDataProcessor";
import { connectToDatabase } from "@blueprint/shared/config";
import { loadConfig } from "@blueprint/shared/utils";
import logger from "@blueprint/shared/utils/logger";
import { join } from "path";

// Load .env files in the desired order
loadConfig(__dirname, ".."); // Load backend/.env last
loadConfig(__dirname, "..", "..", "shared"); // Load shared/.env second

const res1 = join(__dirname, ".."); // Load backend/.env last
const res2 = join(__dirname, "..", "..", "shared"); // Load shared/.env second

console.log("res", res1);
console.log("res2", res2);

process.env.NODE_ENV = "development";

export default async () => {
  try {
    await connectToDatabase(seedInitialDataProcessor);
  } catch (error) {
    logger.info(error);
  }
};
