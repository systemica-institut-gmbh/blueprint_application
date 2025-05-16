import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  reencryptionSchema,
  rewrapSchema,
} from "@blueprint/backend/api/schemas/encryption/encryptionSchema";

/**
 * Simplified Swagger Definition for Vaults
 *
 * This file contains OpenAPI path registrations for vaults-related endpoints.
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

// POST /api/vaults/reencrypt-db
registry.registerPath({
  method: "post",
  path: "/api/vaults/reencrypt-db",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Vaults"],
  request: createRequest(reencryptionSchema, "reencryptionSchema", "post"),
  responses: createStandardResponses(),
});

// POST /api/vaults/rewrap-db
registry.registerPath({
  method: "post",
  path: "/api/vaults/rewrap-db",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Vaults"],
  request: createRequest(rewrapSchema, "rewrapSchema", "post"),
  responses: createStandardResponses(),
});

// POST /api/vaults/rotate-key
registry.registerPath({
  method: "post",
  path: "/api/vaults/rotate-key",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Vaults"],
  responses: createStandardResponses(),
});
