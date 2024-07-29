import { Request, Response } from "express";
import path from "path";
import Joi from "joi";
import { themeMessages } from "@main/shared/constants";
import { uploadFileMiddleware } from "@shared/middleware";
import { responseHandler } from "@shared/utils";
import { PageJsonItem, UpdateSettingsParams } from "@main/shared/interfaces/cmsInterface";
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

export const saveFile = async (req: Request, res: Response): Promise<void> => {
  uploadFileMiddleware.single("file")(req, res, async (err: any) => {
    if (err) {
      return res.status(500).json({ error: themeMessages.FileUploadErr });
    }

    if (!req.file) {
      return res.status(400).json({ error: themeMessages.FileNotProvided });
    }

    const { filename } = req.file;

    await responseHandler(res, saveFileService, false, filename);
  });
};

export const deleteFile = async (req: Request, res: Response): Promise<void> => {
  const { filename, path: filePath } = req.body;

  if (!filename || !filePath) {
    res.status(400).json({ error: themeMessages.ValidationError });
    return;
  }

  const fullPath = path.join(process.cwd(), "..", "frontend", "public", filePath, filename);

  await responseHandler(res, deleteFileService, false, fullPath);
};

export const updateSettings = async (req: Request<{}, {}, UpdateSettingsParams>, res: Response): Promise<void> => {
  const schema = Joi.object({
    indexPage: Joi.boolean().required(),
    structuredData: Joi.string().allow("", null),
    metaTitle: Joi.string().allow("", null),
    metaDesc: Joi.string().allow("", null),
    metaKeywords: Joi.array().allow("", null),
    urlTxt: Joi.string().allow("", null),
    h1: Joi.string().allow("", null),
    h3: Joi.string().allow("", null),
    picture: Joi.string().allow("", null),
    pageType: Joi.number().required(),
    id: Joi.string().allow(""),
  });

  const { error } = schema.validate(req.body);
  const errorParam = error ? true : false;

  const { id, urlTxt, picture, indexPage, structuredData, metaTitle, metaDesc, metaKeywords, h1, h3, pageType } = req.body;

  const baseUrl = getBaseUrl(req);

  await responseHandler(res, updateSettingsService, errorParam, {
    baseUrl,
    id,
    urlTxt,
    picture,
    indexPage,
    structuredData,
    metaTitle,
    metaDesc,
    metaKeywords,
    h1,
    h3,
    pageType,
  });
};

export const updateKit = async (req: Request, res: Response): Promise<void> => {
  const cms = Joi.object({
    kit: Joi.string().required(),
    id: Joi.string().allow(""),
  });

  const { error } = cms.validate(req.body);
  const errorParam = error ? true : false;

  const { id, kit } = req.body;
  const cmsKit = JSON.parse(kit) as PageJsonItem[];

  await responseHandler(res, updateKitService, errorParam, id, cmsKit);
};

export const save = async (req: Request, res: Response): Promise<void> => {
  const cmsSchema = Joi.object({
    indexPage: Joi.boolean().required(),
    structuredData: Joi.string().allow("", null),
    metaTitle: Joi.string().allow("", null),
    metaDesc: Joi.string().allow("", null),
    metaKeywords: Joi.string().allow("", null), // Changed to string for payload compatibility
    urlTxt: Joi.string().required(),
    h1: Joi.string().required(),
    h3: Joi.string().required(),
    picture: Joi.string().allow("", null),
    pageType: Joi.number().required(),
    kit: Joi.string().required(),
  });

  const { error } = cmsSchema.validate(req.body);
  const errorParam = error ? true : false;

  const { urlTxt, picture, indexPage, structuredData, metaTitle, metaDesc, metaKeywords, h1, h3, pageType, kit } = req.body;
  const cmsKit = JSON.parse(kit) as PageJsonItem[];
  const baseUrl = getBaseUrl(req);

  await responseHandler(res, saveCmsService, errorParam, {
    baseUrl,
    urlTxt,
    picture,
    indexPage,
    structuredData,
    metaTitle,
    metaDesc,
    metaKeywords,
    h1,
    h3,
    pageType,
    cmsKit,
  });
};

export const getAllPages = async (req: Request, res: Response): Promise<void> => {
  // Pagination parameters
  const page = parseInt(req.query.page as string) || null;
  const limit = parseInt(req.query.limit as string) || null;

  // Search query
  const searchQuery = req.query.search as string;

  await responseHandler(res, getAllPagesService, false, page, limit, searchQuery);
};

export const deleteById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.body;

  await responseHandler(res, deleteByIdService, false, id);
};

export const getPageById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.body;

  await responseHandler(res, getPageByIdService, false, id);
};

export const getPageByUrlTxt = async (req: Request, res: Response): Promise<void> => {
  const { urlTxt } = req.body;

  await responseHandler(res, getPageByUrlTxtService, false, urlTxt);
};
