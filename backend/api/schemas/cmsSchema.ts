import { z } from 'zod';

export const deleteFileSchema = z.object({
    filename: z.string().min(1),
    filePath: z.string().min(1),
});

export const updateSettingsSchema = z.object({
    indexPage: z.boolean(),
    structuredData: z.string().nullable().optional(),
    metaTitle: z.string().nullable().optional(),
    metaDesc: z.string().nullable().optional(),
    metaKeywords: z.array(z.string()).nullable(),
    urlTxt: z.string().min(1),
    page: z.string().min(1),
    picture: z.string().nullable().optional(),
    pageType: z.number().min(1),
    id: z.string().optional(),
});

export const updateKitSchema = z.object({
    kit: z.string().min(1),
    id: z.string().optional(),
});

export const saveSchema = z.object({
    indexPage: z.boolean(),
    structuredData: z.string().nullable().optional(),
    metaTitle: z.string().nullable().optional(),
    metaDesc: z.string().nullable().optional(),
    metaKeywords: z.array(z.string()).nullable(),
    urlTxt: z.string(),
    page: z.string(),
    picture: z.string().nullable().optional(),
    pageType: z.number().min(1),
    kit: z.string(),
})