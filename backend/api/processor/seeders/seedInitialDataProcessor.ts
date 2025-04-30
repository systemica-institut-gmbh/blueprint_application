import { seedInitialDataProcessor as blueprintSeedInitialDataProcessor } from "@blueprint/backend/api/processors/seeders/seedInitialDataProcessor";
import { rolesSeeder } from "../../../seeders/rolesSeeder";
import { generalTermsConditionSeeder } from "../../../seeders/generalTermsConditionSeeder";
import { InfoDataProtectionSeeder } from "../../../seeders/infoDataProtectionSeeder";
import { contactSeeder } from "../../../seeders/contactSeeder";
import { ticketCategoriesSeeder } from "../../../seeders/ticketCategorySeeder";
import { ticketClassificationSeeder } from "../../../seeders/ticketClassificationSeeder";
import { ticketIDFieldSeeder } from "../../../seeders/ticketIDFieldSeeder";
import logger from "@blueprint/shared/utils/logging/logger";

// Seed initial data
export const seedInitialDataProcessor = async () => {
  try {
    await rolesSeeder();
    await blueprintSeedInitialDataProcessor();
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
