import { z } from "@blueprint/shared/config/zodConfig";

/**
 * Schema for validating the request body of the getAllPagesByType API.
 */
export const getAllPagesByTypeSchema = z.object({
    kit: z.boolean().optional(), // Optional boolean indicating if a kit is included.
    pageType: z.number().min(1), // Page type, must be a number greater than or equal to 1.
});

/**
 * Schema for validating the request body of the checkPageExist API.
 */
export const checkPageExistSchema = z.object({
    urlTxt: z.string().min(1), // The URL text to check, must be a non-empty string.
    id: z.string().optional(), // Optional field for the ID to exclude from the check.
});

/**
 * Schema for validating the request body of the saveFile API.
 */
export const saveFileSchema = z.object({
    filename: z.string().min(1), // The filename of the uploaded file, must be a non-empty string.
});

/**
 * Schema for validating the request body of the deleteFile API.
 */
export const deleteFileSchema = z.object({
    filename: z.string().min(1), // The filename of the file to delete, must be a non-empty string.
    filePath: z.string().min(1), // The file path of the file to delete, must be a non-empty string.
});

/**
 * Schema for validating the request body of the updateSettings API.
 */
export const updateSettingsSchema = z.object({
    indexPage: z.boolean(), // Whether the page is an index page.
    structuredData: z.string().nullable().optional(), // Structured data for the page, optional and nullable.
    metaTitle: z.string().nullable().optional(), // The meta title of the page, optional and nullable.
    metaDesc: z.string().nullable().optional(), // The meta description of the page, optional and nullable.
    metaKeywords: z.array(z.string().min(1)).nullable(), // An array of meta keywords, nullable.
    urlTxt: z.string().min(1), // The URL text of the page, must be a non-empty string.
    page: z.string().min(1), // The page name, must be a non-empty string.
    picture: z.string().nullable().optional(), // The picture associated with the page, optional and nullable.
    pageType: z.number().min(1), // Page type, must be a number greater than or equal to 1.
    id: z.string().optional(), // Optional ID for the page.
});

/**
 * Schema for validating the request body of the updateKit API.
 */
export const updateKitSchema = z.object({
    kit: z.string().min(1), // The kit to update, must be a non-empty string.
    id: z.string().optional(), // Optional ID for the kit.
});

/**
 * Schema for validating the request body of the save API.
 */
export const saveSchema = z.object({
    indexPage: z.boolean(), // Whether the page is an index page.
    structuredData: z.string().nullable().optional(), // Structured data for the page, optional and nullable.
    metaTitle: z.string().nullable().optional(), // The meta title of the page, optional and nullable.
    metaDesc: z.string().nullable().optional(), // The meta description of the page, optional and nullable.
    metaKeywords: z.array(z.string().min(1)).nullable(), // An array of meta keywords, nullable.
    urlTxt: z.string().min(1), // The URL text of the page.
    page: z.string().min(1), // The page name.
    picture: z.string().nullable().optional(), // The picture associated with the page, optional and nullable.
    pageType: z.number().min(1), // Page type, must be a number greater than or equal to 1.
    kit: z.string().min(1), // The kit associated with the page.
});

/**
 * Schema for validating the request query of the getAllPages API.
 */
export const getAllPagesSchema = z.object({
    page: z.string().optional().transform((val) => (val ? parseInt(val, 10) : null)), // Optional page number, transformed to an integer.
    limit: z.string().optional().transform((val) => (val ? parseInt(val, 10) : null)), // Optional limit, transformed to an integer.
    type: z.string().optional().transform((val) => (val ? val.split(",").map(Number) : null)), // Optional type, split into an array of numbers.
    search: z.string().optional(), // Optional search query.
});

/**
 * Schema for validating the request body of the deleteById API.
 */
export const deleteAndGetByIdSchema = z.object({
    id: z.string().min(1), // The ID of the page to delete, must be a non-empty string.
});

/**
 * Schema for validating the request body of the getPageByUrlTxt API.
 */
export const getPageByUrlTxtSchema = z.object({
    urlTxt: z.string().min(1), // The URL text of the page, must be a non-empty string.
});