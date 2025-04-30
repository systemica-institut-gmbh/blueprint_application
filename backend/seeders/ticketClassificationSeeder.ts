import { themeMessages } from "@shared/constants";
import { TicketClassification } from "@blueprint/shared/models/ticket/ticketClassification";
import logger from "@blueprint/shared/utils/logging/logger";

/**
 * Seeds classification into the database if it doesn't already exist.
 * @param {string} classificationName - The name of the classification.
 * @param {string} parent - The parent of the classification.
 * @param {string} classification - Classification path.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
const classificationSeeder = async (
  classificationNumber: number,
  classificationName: string,
  parent: string,
  classification: string
): Promise<void> => {
  const classificationExists = await TicketClassification.findOne({
    category: classification,
  });
  if (!classificationExists) {
    const classificationObj = new TicketClassification({
      classificationNumber: classificationNumber,
      name: classificationName,
      parent: parent,
      category: classification,
    });
    await classificationObj.save();
    logger.info(
      `${classification} classification${classificationNumber} created`
    );
  }
};

/**
 * Seeds classifications into the database if they don't already exist.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
export const ticketClassificationSeeder = async (): Promise<void> => {
  try {
    // defect goes under classification 1
    await Promise.all([
      classificationSeeder(1, "Defect", "/", "/Defect"),
      classificationSeeder(1, "Janitor", "/Defect", "/Defect/Janitor"),
      classificationSeeder(1, "Eletrician", "/Defect", "/Defect/Electrician"),
      classificationSeeder(1, "Plumber", "/Defect", "/Defect/Plumber"),
      classificationSeeder(
        1,
        "Pipe Cleaner",
        "/Defect",
        "/Defect/Pipe Cleaner"
      ),
      classificationSeeder(1, "Roofer", "/Defect", "/Defect/Roofer"),
    ]);

    // complaint goes under classification 2
    await Promise.all([
      // complaint
      classificationSeeder(2, "Complaint", "/", "/Complaint"),
      classificationSeeder(
        2,
        "Administration",
        "/Complaint",
        "/Complaint/Administration"
      ),
      classificationSeeder(2, "Tenant", "/Complaint", "/Complaint/Tenant"),
    ]);

    // some general goes under classification 3
    await Promise.all([
      // tenant inquiry
      classificationSeeder(3, "TenantInquiry", "/", "/TenantInquiry"),
    ]);

    //extra sample options for classification  4
    await Promise.all([
      classificationSeeder(4, "OwnerInquiry", "/", "/OwnerInquiry"),
    ]);

    //extra option for classification 5
    await Promise.all([
      classificationSeeder(5, "Termination", "/", "/Termination"),
    ]);
  } catch (error) {
    // Handle any errors that occur during the seeding process
    logger.error(themeMessages.InternalServerError);
  }
};
