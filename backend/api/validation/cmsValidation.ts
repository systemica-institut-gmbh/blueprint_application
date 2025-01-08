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
  getPageByUrlTxtSchema
} from "api/schemas/cmsSchema";

/**
 * Validates the request body for the getAllPagesByType API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const getAllPagesByTypeValidation = (req: Request) => {
  getAllPagesByTypeSchema.parse(req.body);
};

/**
 * Validates the request body for the checkPageExist API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const checkPageExistValidation = (req: Request) => {
  checkPageExistSchema.parse(req.body);
};

/**
 * Validates the request for the saveFile API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const saveFileValidation = (req: Request) => {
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
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const deleteFileValidation = (req: Request) => {
  deleteFileSchema.parse(req.body);
};

/**
 * Validates the request body for the updateSettings API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const updateSettingsValidation = (req: Request) => {
  updateSettingsSchema.partial().parse(req.body);
};

/**
 * Validates the request body for the updateKit API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const updateKitValidation = (req: Request) => {
  updateKitSchema.partial().parse(req.body);
};

/**
 * Validates the request body for the save API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const saveValidation = (req: Request) => {
  saveSchema.parse(req.body);
};

/**
 * Validates the query parameters for the getAllPages API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const getAllPagesValidation = (req: Request) => {
  getAllPagesSchema.parse(req.query);
};

/**
 * Validates the query parameters for the deleteAndGetById API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const deleteAndGetByIdValidation = (req: Request) => {
  deleteAndGetByIdSchema.parse(req.body);
};

/**
 * Validates the request body for the getPageByUrlTxt API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const getPageByUrlTxtValidation = (req: Request) => {
  getPageByUrlTxtSchema.parse(req.body);
};