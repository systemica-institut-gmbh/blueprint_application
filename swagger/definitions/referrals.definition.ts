import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  createReferralSchema,
  getReferralByCodeSchema,
} from "@blueprint/backend/api/schemas/referral/referralSchema";

/**
 * Simplified Swagger Definition for Referrals
 *
 * This file contains OpenAPI path registrations for referrals-related endpoints.
 * It uses a direct approach to extract schema components:
 *
 * 1. body - For request bodies (POST/PUT/PATCH methods)
 * 2. params - For path parameters
 * 3. query - For query parameters
 *
 * The schema structure is expected to follow the format:
 * z.object({
 *   body: z.object({ ... }),
 *   params: z.object({ ... }),
 *   query: z.object({ ... })
 * })
 */

// POST /api/referrals/
registry.registerPath({
  method: "post",
  path: "/api/referrals/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Referrals"],
  request: createRequest(createReferralSchema, "createReferralSchema", "post"),
  responses: createStandardResponses(),
});

// GET /api/referrals/:code
registry.registerPath({
  method: "get",
  path: "/api/referrals/:code",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Referrals"],
  request: createRequest(
    getReferralByCodeSchema,
    "getReferralByCodeSchema",
    "get",
  ),
  responses: createStandardResponses(),
});
