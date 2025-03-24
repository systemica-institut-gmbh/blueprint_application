import { connectToDatabase } from "@blueprint/shared/config";
import { loadConfig } from "@blueprint/shared/utils";
import { seedInitialData } from "../api/processor/seeders/seedInitialDataProcessor";
import logger from "@blueprint/shared/utils/logger";

// Load .env files in the desired order
loadConfig(process.cwd()); // Load backend/.env last
loadConfig(process.cwd(), "..", "shared"); // Load shared/.env second

process.env.NODE_ENV = "development";

export default async () => {
  try {
    await connectToDatabase(seedInitialData);
  } catch (error) {
    logger.info(error);
  }
};
