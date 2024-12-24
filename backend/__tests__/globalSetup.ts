import { mongoose } from "@blueprint/shared/config";
import { loadConfig } from "@blueprint/shared/utils";

// Load .env files in the desired order
loadConfig(process.cwd()); // Load backend/.env last
loadConfig(process.cwd(), "..", "shared"); // Load shared/.env second

export default async () => {
  try {
    if (mongoose.connection.readyState !== 1) {
      console.log("Connecting to MongoDB...");
      await mongoose.connect(process.env.DB_URL_TEST || "");
      console.log("Connected to MongoDB");
    }
  } catch (error) {
    console.log(error);
  }
};
