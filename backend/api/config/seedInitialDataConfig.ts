import { seedInitialData as blueprintSeedInitialData } from "@blueprint/backend/api/config/seedInitialDataConfig";

// Seed initial data
export const seedInitialData = async () => {
  try {
    await blueprintSeedInitialData();
    console.log("Static pages seed successfully!");
  } catch (error) {
    console.log("Failed to seed initial data", error);
  }
};
