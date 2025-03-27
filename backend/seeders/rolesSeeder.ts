import { themeMessages } from "@blueprint/shared/constants";
import { Role } from "@blueprint/shared/models/role/roleModel";
import { roles } from "@shared/constants/roles";
import logger from "@blueprint/shared/utils/logger";

/**
 * Seeds a role into the database if it doesn't already exist.
 * @param {string} roleName - The name of the role.
 * @param {number} roleType - The type of the role.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
const roleSeeder = async (
  roleName: string,
  roleType: number
): Promise<void> => {
  const roleExists = await Role.findOne({ roleType });
  if (!roleExists) {
    const role = new Role({ roleName, roleType });
    await role.save();
    logger.info(`${roleName} role created`);
  }
};

/**
 * Seeds roles into the database if they don't already exist.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
export const rolesSeeder = async (): Promise<void> => {
  try {
    // Use Promise.all to seed the roles dynamically from the parsed array
    await Promise.all(
      roles?.map((role) => roleSeeder(role.roleName, role.roleType))
    );
  } catch (error) {
    // Handle any errors that occur during the seeding process
    logger.error(themeMessages.InternalServerError);
  }
};
