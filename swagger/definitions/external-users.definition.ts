import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  createNewUserSchema,
  changeStatusByIdSchema,
  updateUserByIdSchema,
  deleteUsersSchema,
  cipherSchema,
  dataBycipherSchema,
  getAllExternalUserSchema,
  getExternalByUserIdSchema,
} from "@blueprint/backend/api/schemas/user/externalUserSchema";

/**
 * Simplified Swagger Definition for External-users
 *
 * This file contains OpenAPI path registrations for external-users-related endpoints.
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

// POST /api/external-users/
registry.registerPath({
  method: "post",
  path: "/api/external-users/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: createRequest(createNewUserSchema, "createNewUserSchema", "post"),
  responses: createStandardResponses(),
});

// PATCH /api/external-users/:id/status
registry.registerPath({
  method: "patch",
  path: "/api/external-users/:id/status",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: createRequest(
    changeStatusByIdSchema,
    "changeStatusByIdSchema",
    "patch",
  ),
  responses: createStandardResponses(),
});

// PATCH /api/external-users/:id
registry.registerPath({
  method: "patch",
  path: "/api/external-users/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: createRequest(updateUserByIdSchema, "updateUserByIdSchema", "patch"),
  responses: createStandardResponses(),
});

// DELETE /api/external-users/:id
registry.registerPath({
  method: "delete",
  path: "/api/external-users/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: createRequest(deleteUsersSchema, "deleteUsersSchema", "delete"),
  responses: createStandardResponses(),
});

// GET /api/external-users/ciphers
registry.registerPath({
  method: "get",
  path: "/api/external-users/ciphers",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: createRequest(cipherSchema, "cipherSchema", "get"),
  responses: createStandardResponses(),
});

// GET /api/external-users/:userId
registry.registerPath({
  method: "get",
  path: "/api/external-users/:userId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: createRequest(
    getAllExternalUserSchema,
    "getAllExternalUserSchema",
    "get",
  ),
  responses: createStandardResponses(),
});
