import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  setCookieSchema,
  deleteCookieSchema,
} from "@blueprint/backend/api/schemas/cookie/cookieSchema";

/**
 * Simplified Swagger Definition for Cookies
 *
 * This file contains OpenAPI path registrations for cookies-related endpoints.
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

// DELETE /api/cookies/
registry.registerPath({
  method: "delete",
  path: "/api/cookies/",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cookies"],
  responses: createStandardResponses(),
});

// GET /api/cookies/
registry.registerPath({
  method: "get",
  path: "/api/cookies/",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cookies"],
  responses: createStandardResponses(),
});

// POST /api/cookies/
registry.registerPath({
  method: "post",
  path: "/api/cookies/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cookies"],
  request: createRequest(setCookieSchema, "setCookieSchema", "post"),
  responses: createStandardResponses(),
});

// DELETE /api/cookies/
registry.registerPath({
  method: "delete",
  path: "/api/cookies/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cookies"],
  request: createRequest(deleteCookieSchema, "deleteCookieSchema", "delete"),
  responses: createStandardResponses(),
});
