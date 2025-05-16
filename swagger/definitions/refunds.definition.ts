import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  getAllRefundsSchema,
  createRefundSchema,
  updateRefundSchema,
  deleteRefundSchema,
} from "@blueprint/backend/api/schemas/refund/refundSchema";

/**
 * Simplified Swagger Definition for Refunds
 *
 * This file contains OpenAPI path registrations for refunds-related endpoints.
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

// GET /api/refunds/
registry.registerPath({
  method: "get",
  path: "/api/refunds/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Refunds"],
  request: createRequest(getAllRefundsSchema, "getAllRefundsSchema", "get"),
  responses: createStandardResponses(),
});

// POST /api/refunds/
registry.registerPath({
  method: "post",
  path: "/api/refunds/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Refunds"],
  request: createRequest(createRefundSchema, "createRefundSchema", "post"),
  responses: createStandardResponses(),
});

// PATCH /api/refunds/:id
registry.registerPath({
  method: "patch",
  path: "/api/refunds/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Refunds"],
  request: createRequest(updateRefundSchema, "updateRefundSchema", "patch"),
  responses: createStandardResponses(),
});

// DELETE /api/refunds/:id
registry.registerPath({
  method: "delete",
  path: "/api/refunds/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Refunds"],
  request: createRequest(deleteRefundSchema, "deleteRefundSchema", "delete"),
  responses: createStandardResponses(),
});
