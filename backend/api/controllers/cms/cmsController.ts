import { responseHandler } from "@shared/utils";
import { checkPageExistService, getAllPagesByTypeService } from "api/services/cms/cmsService";
import { Request, Response } from "express";

/**
 * Handles retrieving all pages by page type.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const getAllPagesByType = async (req: Request, res: Response): Promise<void> => {
  const { kit, pageType } = req.body;

  await responseHandler(res, getAllPagesByTypeService, false, kit, pageType);
};

export const checkPageExist = async (req: Request, res: Response): Promise<void> => {
  const { urlTxt, id } = req.body;

  await responseHandler(res, checkPageExistService, false, urlTxt, id);
};
