import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import { billingSchema } from "@blueprint/backend/api/schemas/billing/billingSchema";

/**
 * Simplified Swagger Definition for Billings
 *
 * This file contains OpenAPI path registrations for billings-related endpoints.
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

// POST /api/billings/
registry.registerPath({
  method: "post",
  path: "/api/billings/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Billings"],
  request: createRequest(billingSchema, "billingSchema", "post"),
  responses: createStandardResponses(),
});

// POST /api/billings/cancel/:id
registry.registerPath({
  method: "post",
  path: "/api/billings/cancel/:id",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Billings"],
  responses: createStandardResponses(),
});
