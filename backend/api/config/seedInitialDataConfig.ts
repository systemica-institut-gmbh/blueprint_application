import { seedInitialData as blueprintSeedInitialData } from "@blueprint/backend/api/config/seedInitialDataConfig";
import { ticketCategoriesSeeder } from "seeders/ticketCategorySeeder";

// Seed initial data
export const seedInitialData = async () => {
  try {
    await blueprintSeedInitialData();
    await ticketCategoriesSeeder();
    console.log("Static pages seed successfully!");
  } catch (error) {
    console.log("Failed to seed initial data", error);
  }
};
