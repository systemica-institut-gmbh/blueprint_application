import { themeMessages } from "@shared/constants";
import { TicketCategory } from "@blueprint/shared/models/ticket/ticketCategory";
import logger from "@blueprint/shared/utils/logging/logger";

/**
 * Seeds categories into the database if it doesn't already exist.
 * @param {string} categoryName - The name of the category.
 * @param {string} parent - The parent of the category.
 * @param {string} category - Category path.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
const categorySeeder = async (
  categoryName: string,
  parent: string,
  category: string
): Promise<void> => {
  const categoryExists = await TicketCategory.findOne({ category: category });
  if (!categoryExists) {
    const categoryObj = new TicketCategory({
      name: categoryName,
      parent: parent,
      category: category,
    });
    await categoryObj.save();
    logger.info(`${category} category created`);
  }
};

/**
 * Seeds categories into the database if they don't already exist.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
export const ticketCategoriesSeeder = async (): Promise<void> => {
  try {
    await Promise.all([
      // defect
      categorySeeder("Defect", "/", "/Defect"),
      categorySeeder("Janitor", "/Defect", "/Defect/Janitor"),
      categorySeeder("Eletrician", "/Defect", "/Defect/Electrician"),
      categorySeeder("Plumber", "/Defect", "/Defect/Plumber"),
      categorySeeder("Pipe Cleaner", "/Defect", "/Defect/Pipe Cleaner"),
      categorySeeder("Roofer", "/Defect", "/Defect/Roofer"),

      // complaint
      categorySeeder("Complaint", "/", "/Complaint"),
      categorySeeder(
        "Administration",
        "/Complaint",
        "/Complaint/Administration"
      ),
      categorySeeder("Tenant", "/Complaint", "/Complaint/Tenant"),

      // tenant inquiry
      categorySeeder("Tenant Inquiry", "/", "/Tenant Inquiry"),

      // owner inquiry
      categorySeeder("Owner Inquiry", "/", "/Owner Inquiry"),

      // termination
      categorySeeder("Termination", "/", "/Termination"),
    ]);
  } catch (error) {
    // Handle any errors that occur during the seeding process
    logger.error(themeMessages.InternalServerError);
  }
};
