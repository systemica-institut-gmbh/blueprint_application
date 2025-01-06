/**
 * Validates the data retention fields in the request body.
 *
 * @param {Request} req - The Express request object.
 * @returns {boolean} - True if validation fails, false otherwise.
 */
import { Request } from "express";
import { dataRetentionSchema } from "../schemas/dataRetentionSchema";

export const dataRetentionValidation = (req: Request): boolean => {
    const result = dataRetentionSchema.safeParse(req.body);
    return !result.success;
};
