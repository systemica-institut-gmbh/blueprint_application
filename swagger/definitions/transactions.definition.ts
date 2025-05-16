import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  transactionSchema,
  deleteTransactionSchema,
} from "@blueprint/backend/api/schemas/transaction/transactionSchema";

/**
 * Simplified Swagger Definition for Transactions
 *
 * This file contains OpenAPI path registrations for transactions-related endpoints.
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

// POST /api/transactions/
registry.registerPath({
  method: "post",
  path: "/api/transactions/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Transactions"],
  request: createRequest(transactionSchema, "transactionSchema", "post"),
  responses: createStandardResponses(),
});

// PATCH /api/transactions/:id
registry.registerPath({
  method: "patch",
  path: "/api/transactions/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Transactions"],
  request: createRequest(transactionSchema, "transactionSchema", "patch"),
  responses: createStandardResponses(),
});

// DELETE /api/transactions/:id
registry.registerPath({
  method: "delete",
  path: "/api/transactions/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Transactions"],
  request: createRequest(
    deleteTransactionSchema,
    "deleteTransactionSchema",
    "delete",
  ),
  responses: createStandardResponses(),
});
