import { z } from 'zod';

/**
 * Schema for data retention policy
 */
export const dataRetentionSchema = z.object({
    isDeleted: z.number().int().min(0).max(2).default(0),
    expireAt: z.date().nullable().default(null).optional(),
})