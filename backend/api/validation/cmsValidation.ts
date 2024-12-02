import { Request } from "express";
import { updateKitSchema, deleteFileSchema, updateSettingsSchema, saveSchema } from "api/schemas/cmsSchema";

/**
 * Validates deleteFileValidation request body.
 *
 * @param {Request} req
 * @returns {boolean}
 */
export const deleteFileValidation = (req: Request) => {
    const result = deleteFileSchema.safeParse(req.body);

    return !result.success;
}

/**
 * Validation for updating settings request body.
 *
 * @param {Request} req
 * @returns {boolean}
 */
export const updateSettingsValidation = (req: Request) => {
  const result = updateSettingsSchema.safeParse(req.body);

  return !result.success;
};

/**
 * Validates updateKit request body.
 *
 * @param {Request} req
 * @returns {boolean}
 */
export const updateKitValidation = (req: Request) => {
  const result = updateKitSchema.safeParse(req.body);

  return !result.success;
}

export const saveValidation = (req: Request) => {
  const result = saveSchema.safeParse(req.body);

  return !result.success;
}