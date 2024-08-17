import { seedInitialData as blueprintSeedInitialData } from "@blueprint/backend/api/config/seedInitialDataConfig";
import { generalTermsConditionSeeder } from "seeders/generalTermsConditionSeeder";
import { InfoDataProtectionSeeder } from "seeders/infoDataProtectionSeeder";

// Seed initial data
export const seedInitialData = async () => {
  try {
    await blueprintSeedInitialData();
    await InfoDataProtectionSeeder();
    await generalTermsConditionSeeder();
    console.log("Static pages seed successfully!");
  } catch (error) {
    console.log("Failed to seed initial data", error);
  }
};
