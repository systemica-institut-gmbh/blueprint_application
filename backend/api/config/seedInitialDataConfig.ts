import { seedInitialData as blueprintSeedInitialData } from "@blueprint/backend/api/config/seedInitialDataConfig";
import { generalTermsConditionSeeder } from "seeders/generalTermsConditionSeeder";
import { InfoDataProtectionSeeder } from "seeders/infoDataProtectionSeeder";
import { kontaktSeeder } from "seeders/kontaktSeeder";

// Seed initial data
export const seedInitialData = async () => {
  try {
    await blueprintSeedInitialData();
    await InfoDataProtectionSeeder();
    await generalTermsConditionSeeder();
    await kontaktSeeder();
    console.log("Static pages seed successfully!");
  } catch (error) {
    console.log("Failed to seed initial data", error);
  }
};
