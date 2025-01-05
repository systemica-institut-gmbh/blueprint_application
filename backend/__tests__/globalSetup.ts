import { connectToDatabase } from "@blueprint/shared/config";
import { loadConfig } from "@blueprint/shared/utils";
import { seedInitialData } from "api/config/seedInitialDataConfig";

// Load .env files in the desired order
loadConfig(process.cwd()); // Load backend/.env last
loadConfig(process.cwd(), "..", "shared"); // Load shared/.env second

process.env.NODE_ENV = "test";

export default async () => {
  try {
    await connectToDatabase(seedInitialData);
  } catch (error) {
    console.log(error);
  }
};
