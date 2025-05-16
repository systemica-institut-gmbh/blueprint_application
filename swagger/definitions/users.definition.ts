import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  getAllUsersSchema,
  getAllUsersAndAnonUsersSchema,
  updateUserSchema,
  userIdSchema,
} from "@blueprint/backend/api/schemas/user/userSchema";

/**
 * Simplified Swagger Definition for Users
 *
 * This file contains OpenAPI path registrations for users-related endpoints.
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

// GET /api/users/
registry.registerPath({
  method: "get",
  path: "/api/users/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Users"],
  request: createRequest(getAllUsersSchema, "getAllUsersSchema", "get"),
  responses: createStandardResponses(),
});

// PATCH /api/users/details
registry.registerPath({
  method: "patch",
  path: "/api/users/details",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Users"],
  request: createRequest(updateUserSchema, "updateUserSchema", "patch"),
  responses: createStandardResponses(),
});

// GET /api/users/:id
registry.registerPath({
  method: "get",
  path: "/api/users/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Users"],
  request: createRequest(userIdSchema, "userIdSchema", "get"),
  responses: createStandardResponses(),
});

// DELETE /api/users/:id
registry.registerPath({
  method: "delete",
  path: "/api/users/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Users"],
  request: createRequest(userIdSchema, "userIdSchema", "delete"),
  responses: createStandardResponses(),
});
