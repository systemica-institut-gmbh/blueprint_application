import { seedInitialData as blueprintSeedInitialData } from "@blueprint/backend/api/config/seedInitialDataConfig";
import { generalTermsConditionSeeder } from "../../seeders/generalTermsConditionSeeder";
import { InfoDataProtectionSeeder } from "../../seeders/infoDataProtectionSeeder";
import { contactSeeder } from "../../seeders/contactSeeder";
import { ticketCategoriesSeeder } from "../../seeders/ticketCategorySeeder";
import { ticketClassificationSeeder } from "../../seeders/ticketClassificationSeeder";
import { ticketIDFieldSeeder } from "../../seeders/ticketIDFieldSeeder";
import logger from "@blueprint/shared/utils/logger";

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
    logger.info("Static pages seed successfully!");
  } catch (error) {
    logger.info("Failed to seed initial data", error);
  }
};
