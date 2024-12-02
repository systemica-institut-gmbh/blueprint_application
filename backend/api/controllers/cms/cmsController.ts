import path from "path";
import { Request, Response } from "express";
import { themeMessages } from "@shared/constants";
import { uploadFileMiddleware } from "@blueprint/shared/middleware";
import { responseHandler } from "@blueprint/shared/utils";
import { PageJsonItem, UpdateSettingsParams } from "@shared/interfaces/cmsInterface";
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
import { deleteFileValidation, saveValidation, updateKitValidation, updateSettingsValidation } from "api/validation/cmsValidation";

/**
 * Handles retrieving all pages by page type.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const getAllPagesByType = async (req: Request, res: Response): Promise<void> => {
  const { kit, pageType } = req.body;

  // Use responseHandler to handle the service response
  await responseHandler(res, getAllPagesByTypeService, false, kit, pageType);
};

/**
 * Checks if a page exists.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const checkPageExist = async (req: Request, res: Response): Promise<void> => {
  const { urlTxt, id } = req.body;

  // Use responseHandler to handle the service response
  await responseHandler(res, checkPageExistService, false, urlTxt, id);
};

/**
 * Handles file upload and saves the file.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const saveFile = async (req: Request, res: Response): Promise<void> => {
  // Middleware to handle file upload
  uploadFileMiddleware.single("file")(req, res, async (err: any) => {
    if (err) {
      return res.status(500).json({ error: themeMessages.FileUploadErr });
    }

    if (!req.file) {
      return res.status(400).json({ error: themeMessages.FileNotProvided });
    }

    const { filename } = req.file;

    // Use responseHandler to handle the service response
    await responseHandler(res, saveFileService, false, filename);
  });
};

/**
 * Deletes a file by its filename and path.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const deleteFile = async (req: Request, res: Response): Promise<void> => {
  const { filename, filePath } = req.body;

  // Construct the full file path
  const fullPath = path.join(process.cwd(), "..", "frontend", "public", filePath, filename);

  const error = deleteFileValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(res, deleteFileService, error, fullPath);
};

/**
 * Updates the settings of a CMS page.
 * @param {Request} req - The Express request object with UpdateSettingsParams body.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const updateSettings = async (req: Request<{}, {}, UpdateSettingsParams>, res: Response): Promise<void> => {
  const { id, urlTxt, picture, indexPage, structuredData, metaTitle, metaDesc, metaKeywords, page, pageType } = req.body;

  // Get base URL for constructing full URLs
  const baseUrl = getBaseUrl(req);

  const error = updateSettingsValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(res, updateSettingsService, error, {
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
export const updateKit = async (req: Request, res: Response): Promise<void> => {
  const { id, kit } = req.body;
  const cmsKit = JSON.parse(kit) as PageJsonItem[];

  const error = updateKitValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(res, updateKitService, error, id, cmsKit);
};

/**
 * Saves a new CMS page.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const save = async (req: Request, res: Response): Promise<void> => {
  const { urlTxt, picture, indexPage, structuredData, metaTitle, metaDesc, metaKeywords, page, pageType, kit } = req.body;
  const cmsKit = JSON.parse(kit) as PageJsonItem[];
  const baseUrl = getBaseUrl(req);

  const error = saveValidation(req);

  // Use responseHandler to handle the service response
  await responseHandler(res, saveCmsService, error, {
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
export const getAllPages = async (req: Request, res: Response): Promise<void> => {
  // Pagination parameters
  const page = parseInt(req.query.page as string) || null;
  const limit = parseInt(req.query.limit as string) || null;
  const type = (req.query.type as string) || null;
  const typeArray = type?.split(",").map(Number);

  // Search query
  const searchQuery = req.query.search as string;

  // Use responseHandler to handle the service response
  await responseHandler(res, getAllPagesService, false, page, limit, typeArray, searchQuery);
};

/**
 * Deletes a page by its ID.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const deleteById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.body;

  // Use responseHandler to handle the service response
  await responseHandler(res, deleteByIdService, false, id);
};

/**
 * Retrieves a page by its ID.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const getPageById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.body;

  // Use responseHandler to handle the service response
  await responseHandler(res, getPageByIdService, false, id);
};

/**
 * Retrieves a page by its URL text.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const getPageByUrlTxt = async (req: Request, res: Response): Promise<void> => {
  const { urlTxt } = req.body;

  // Use responseHandler to handle the service response
  await responseHandler(res, getPageByUrlTxtService, false, urlTxt);
};
