import path from "path";
import { Request, Response, NextFunction } from "express";
import { PageJsonItem, UpdateSettingsParams } from "@shared/interfaces/cmsInterface";
import { themeMessages } from "@shared/constants";
import { uploadFileMiddleware } from "@blueprint/shared/middleware";
import { responseHandler2 as responseHandler } from "@blueprint/shared/utils";
import { getBaseUrl } from "@blueprint/backend/api/utils/baseUrl";
import {
  checkPageExistService,
  deleteByIdService,
  deleteFileService,
  getAllPagesByTypeService,
  getAllPagesService,
  getPageByUrlTxtService,
  getPageByIdService,
  saveCmsService,
  saveFileService,
  updateKitService,
  updateSettingsService,
} from "api/services/cms/cmsService";
import { 
  checkPageExistValidation, 
  deleteAndGetByIdValidation, 
  deleteFileValidation, 
  getAllPagesByTypeValidation, 
  getAllPagesValidation, 
  getPageByUrlTxtValidation, 
  saveFileValidation, 
  saveValidation, 
  updateKitValidation, 
  updateSettingsValidation 
} from "api/validation/cmsValidation";

/**
 * Handles retrieving all pages by page type.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const getAllPagesByType = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const { kit, pageType } = req.body;

  getAllPagesByTypeValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(req, res, next, getAllPagesByTypeService, kit, pageType);
};

/**
 * Checks if a page exists.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const checkPageExist = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const { urlTxt, id } = req.body;

  checkPageExistValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(req, res, next, checkPageExistService, urlTxt, id);
};

/**
 * Handles file upload and saves the file.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const saveFile = async (req: Request, res: Response,
  next: NextFunction,
): Promise<void> => {
  // Middleware to handle file upload
  uploadFileMiddleware.single("file")(req, res, async (err: any) => {
    if (err) {
      return res.status(500).json({ error: themeMessages.FileUploadErr });
    }
    saveFileValidation(req);

    if (!req.file) {
      return res.status(400).json({ error: themeMessages.FileNotProvided });
    }

    const { filename } = req.file;

    // Use responseHandler to handle the service response
    await responseHandler(req, res, next, saveFileService, filename);
  });
};

/**
 * Deletes a file by its filename and path.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const deleteFile = async (req: Request, res: Response,
  next: NextFunction,
): Promise<void> => {
  const { filename, filePath } = req.body;

  // Construct the full file path
  const fullPath = path.join(process.cwd(), "..", "frontend", "public", filePath, filename);

  deleteFileValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(req, res, next, deleteFileService, fullPath);
};

/**
 * Updates the settings of a CMS page.
 * @param {Request} req - The Express request object with UpdateSettingsParams body.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const updateSettings = async (req: Request<{}, {}, UpdateSettingsParams>, res: Response,
  next: NextFunction,
): Promise<void> => {
  const { id, urlTxt, picture, indexPage, structuredData, metaTitle, metaDesc, metaKeywords, page, pageType } = req.body;

  // Get base URL for constructing full URLs
  const baseUrl = getBaseUrl(req);

  updateSettingsValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(req, res, next, updateSettingsService, {
    baseUrl,
    id,
    urlTxt,
    picture,
    indexPage,
    structuredData,
    metaTitle,
    metaDesc,
    metaKeywords,
    page,
    pageType,
  });
};

/**
 * Updates a CMS kit.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const updateKit = async (req: Request, res: Response,
  next: NextFunction,
): Promise<void> => {
  const { id, kit } = req.body;
  const cmsKit = JSON.parse(kit) as PageJsonItem[];

  updateKitValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(req, res, next, updateKitService, id, cmsKit);
};

/**
 * Saves a new CMS page.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const save = async (req: Request, res: Response,
  next: NextFunction,
): Promise<void> => {
  const { urlTxt, picture, indexPage, structuredData, metaTitle, metaDesc, metaKeywords, page, pageType, kit } = req.body;
  const cmsKit = JSON.parse(kit) as PageJsonItem[];
  const baseUrl = getBaseUrl(req);

  saveValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(req, res, next, saveCmsService, {
    baseUrl,
    urlTxt,
    picture,
    indexPage,
    structuredData,
    metaTitle,
    metaDesc,
    metaKeywords,
    page,
    pageType,
    cmsKit,
  });
};

/**
 * Retrieves all pages with pagination and search query.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const getAllPages = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  // Pagination parameters
  const page = parseInt(req.query.page as string) || null;
  const limit = parseInt(req.query.limit as string) || null;
  const type = (req.query.type as string) || null;
  const typeArray = type?.split(",").map(Number);

  getAllPagesValidation(req);

  // Search query
  const searchQuery = req.query.search as string;

  // Use responseHandler to handle the service response
  await responseHandler(req, res, next, getAllPagesService, page, limit, typeArray, searchQuery);
};

/**
 * Deletes a page by its ID.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const deleteById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const { id } = req.body;
  deleteAndGetByIdValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(req, res, next, deleteByIdService, id);
};

/**
 * Retrieves a page by its ID.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const getPageById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const { id } = req.body;

  deleteAndGetByIdValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(req, res, next, getPageByIdService, id);
};

/**
 * Retrieves a page by its URL text.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const getPageByUrlTxt = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const { urlTxt } = req.body;

  getPageByUrlTxtValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(req, res, next, getPageByUrlTxtService, urlTxt);
};
