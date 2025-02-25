import { Request } from "express";
import {
  getAllPagesByTypeSchema,
  updateKitSchema,
  deleteFileSchema,
  updateSettingsSchema,
  saveSchema,
  checkPageExistSchema,
  saveFileSchema,
  getAllPagesSchema,
  deleteAndGetByIdSchema,
  getPageByUrlTxtSchema,
} from "api/schemas/cmsSchema";

/**
 * Validates the request body for the getAllPagesByType API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */

export const validateGetAllPagesByTypeBody = (req: Request) => {
  getAllPagesByTypeSchema.parse(req.body);
};

/**
 * Validates the request body for the checkPageExist API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const validateCheckPageExistBody = (req: Request) => {
  checkPageExistSchema.parse(req.body);
};

/**
 * Validates the request body for the saveFile API.
 *
 * This function checks whether the incoming request body contains a file
 * and whether the file's metadata (filename) is valid. If the file is not
 * present or the metadata is invalid, it returns `true`, indicating that
 * validation has failed.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */

export const validateSaveFileBody = (req: Request) => {
  // Check if a file is present in the request
  if (!req.file) {
    return true; // Validation fails if no file is uploaded
  }

  // Validate the file's metadata (filename)
  saveFileSchema.parse({ filename: req.file.filename });
};

/**
 * Validates the request body for the deleteFile API.
 *
 * This function checks whether the incoming request body matches the `deleteFileSchema`,
 * ensuring that the necessary fields, such as `filename` and `filePath`, are present.
 * If validation fails, it will throw an error.
 *
 * @param {Request} req - The Express request object containing the request data.
 * @returns {void}
 */

export const validateDeleteFileBody = (req: Request) => {
  deleteFileSchema.parse(req.body);
};

/**
 * Validates the request body for the updateSettings API.
 *
 * This function checks whether the incoming request body matches the
 * `updateSettingsSchema`, ensuring that the necessary fields are present.
 * If validation fails, it will throw an error.
 *
 * @param {Request} req - The Express request object containing the request data.
 * @returns {void}
 */
export const validateUpdateSettingsBody = (req: Request) => {
  updateSettingsSchema.partial().parse(req.body);
};

/**
 * Validates the request body for the updateKit API.
 *
 * This function checks whether the incoming request body matches the
 * `updateKitSchema`, ensuring that the necessary fields are present.
 * If validation fails, it will throw an error.
 *
 * @param {Request} req - The Express request object containing the request data.
 * @returns {void}
 */
export const validateUpdateKitBody = (req: Request) => {
  updateKitSchema.partial().parse(req.body);
};

/**
 * Validates the request body for the save API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const validateSaveBody = (req: Request) => {
  saveSchema.parse(req.body);
};

/**
 * Validates the query parameters for the getAllPages API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const validateGetAllPagesQuery = (req: Request) => {
  getAllPagesSchema.parse(req.query);
};

/**
 * Validates the query parameters for the deleteAndGetById API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const validateDeleteAndGetByIdQuery = (req: Request) => {
  deleteAndGetByIdSchema.parse(req.body);
};

/**
 * Validates the request body for the getPageByUrlTxt API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const validateGetPageByUrlTxtBody = (req: Request) => {
  getPageByUrlTxtSchema.parse(req.body);
};
