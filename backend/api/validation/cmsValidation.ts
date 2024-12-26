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
export const getAllPagesByTypeValidation = (req: Request): boolean => {
  const result = getAllPagesByTypeSchema.safeParse(req.body);
  return !result.success;
};

/**
 * Validates the request body for the checkPageExist API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const checkPageExistValidation = (req: Request): boolean => {
  const result = checkPageExistSchema.safeParse(req.body);
  return !result.success;
};

/**
 * Validates the request for the saveFile API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const saveFileValidation = (req: Request): boolean => {
  // Check if a file is present in the request
  if (!req.file) {
    return true; // Validation fails if no file is uploaded
  }

  // Validate the file's metadata (filename)
  const result = saveFileSchema.safeParse({ filename: req.file.filename });
  return !result.success;
};

/**
 * Validates the request body for the deleteFile API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const deleteFileValidation = (req: Request): boolean => {
  const result = deleteFileSchema.safeParse(req.body);
  return !result.success;
};

/**
 * Validates the request body for the updateSettings API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const updateSettingsValidation = (req: Request): boolean => {
  const result = updateSettingsSchema.partial().safeParse(req.body);
  return !result.success;
};

/**
 * Validates the request body for the updateKit API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const updateKitValidation = (req: Request): boolean => {
  const result = updateKitSchema.partial().safeParse(req.body);
  return !result.success;
};

/**
 * Validates the request body for the save API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const saveValidation = (req: Request): boolean => {
  const result = saveSchema.safeParse(req.body);
  return !result.success;
};

/**
 * Validates the query parameters for the getAllPages API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const getAllPagesValidation = (req: Request): boolean => {
  const result = getAllPagesSchema.safeParse(req.query);
  return !result.success;
};

/**
 * Validates the query parameters for the deleteAndGetById API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const deleteAndGetByIdValidation = (req: Request): boolean => {
  const result = deleteAndGetByIdSchema.safeParse(req.body);
  return !result.success;
};

/**
 * Validates the request body for the getPageByUrlTxt API.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
export const getPageByUrlTxtValidation = (req: Request): boolean => {
  const result = getPageByUrlTxtSchema.safeParse(req.body);
  return !result.success;
};