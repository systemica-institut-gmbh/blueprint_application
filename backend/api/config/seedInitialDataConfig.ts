import { seedInitialData as blueprintSeedInitialData } from "@blueprint/backend/api/config/seedInitialDataConfig";
import { generalTermsConditionSeeder } from "../../seeders/generalTermsConditionSeeder";
import { InfoDataProtectionSeeder } from "../../seeders/infoDataProtectionSeeder";
import { kontaktSeeder } from "../../seeders/kontaktSeeder";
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
    await kontaktSeeder();
    await ticketCategoriesSeeder();
    await ticketClassificationSeeder();
    await ticketIDFieldSeeder();
    logger.info("Static pages seed successfully!");
  } catch (error) {
    logger.info("Failed to seed initial data", error);
  }
};
