import { seedInitialData as blueprintSeedInitialData } from "@blueprint/backend/api/config/seedInitialDataConfig";
import { ticketCategoriesSeeder } from "seeders/ticketCategorySeeder";
import { ticketClassificationSeeder } from "seeders/ticketClassificationSeeder";

// Seed initial data
export const seedInitialData = async () => {
  try {
    await blueprintSeedInitialData();
    await ticketCategoriesSeeder();
    await ticketClassificationSeeder();
    console.log("Static pages seed successfully!");
  } catch (error) {
    console.log("Failed to seed initial data", error);
  }
};
