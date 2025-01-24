import { seedInitialData as blueprintSeedInitialData } from "@blueprint/backend/api/config/seedInitialDataConfig";
import { generalTermsConditionSeeder } from "../../seeders/generalTermsConditionSeeder";
import { InfoDataProtectionSeeder } from "../../seeders/infoDataProtectionSeeder";
import { contactSeeder } from "../../seeders/contactSeeder";
import { ticketCategoriesSeeder } from "../../seeders/ticketCategorySeeder";
import { ticketClassificationSeeder } from "../../seeders/ticketClassificationSeeder";
import { ticketIDFieldSeeder } from "../../seeders/ticketIDFieldSeeder";
// Seed initial data
export const seedInitialData = async () => {
  try {
    await blueprintSeedInitialData();
    await InfoDataProtectionSeeder();
    await generalTermsConditionSeeder();
    await contactSeeder();
    await ticketCategoriesSeeder();
    await ticketClassificationSeeder();
    await ticketIDFieldSeeder();
    console.log("Static pages seed successfully!");
  } catch (error) {
    console.log("Failed to seed initial data", error);
  }
};
