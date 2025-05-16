import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  saveSchema,
  getAllPagesSchema,
  getAllPagesByTypeSchema,
  getPageByUrlTxtSchema,
  deleteAndGetByIdSchema,
  checkPageExistSchema,
  updateSettingsSchema,
  updateKitSchema,
  saveFileSchema,
  deleteFileSchema,
} from "@blueprint/backend/api/schemas/cms/cmsSchema";

/**
 * Simplified Swagger Definition for Cms
 *
 * This file contains OpenAPI path registrations for cms-related endpoints.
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

// POST /api/cms/pages
registry.registerPath({
  method: "post",
  path: "/api/cms/pages",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(saveSchema, "saveSchema", "post"),
  responses: createStandardResponses(),
});

// GET /api/cms/pages
registry.registerPath({
  method: "get",
  path: "/api/cms/pages",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(getAllPagesSchema, "getAllPagesSchema", "get"),
  responses: createStandardResponses(),
});

// GET /api/cms/pages/by-type
registry.registerPath({
  method: "get",
  path: "/api/cms/pages/by-type",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(
    getAllPagesByTypeSchema,
    "getAllPagesByTypeSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// GET /api/cms/pages/by-url-text
registry.registerPath({
  method: "get",
  path: "/api/cms/pages/by-url-text",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(getPageByUrlTxtSchema, "getPageByUrlTxtSchema", "get"),
  responses: createStandardResponses(),
});

// GET /api/cms/pages/:id
registry.registerPath({
  method: "get",
  path: "/api/cms/pages/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(
    deleteAndGetByIdSchema,
    "deleteAndGetByIdSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// GET /api/cms/pages/exists
registry.registerPath({
  method: "get",
  path: "/api/cms/pages/exists",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(checkPageExistSchema, "checkPageExistSchema", "get"),
  responses: createStandardResponses(),
});

// PATCH /api/cms/update-settings
registry.registerPath({
  method: "patch",
  path: "/api/cms/update-settings",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(updateSettingsSchema, "updateSettingsSchema", "patch"),
  responses: createStandardResponses(),
});

// PATCH /api/cms/update-kit
registry.registerPath({
  method: "patch",
  path: "/api/cms/update-kit",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(updateKitSchema, "updateKitSchema", "patch"),
  responses: createStandardResponses(),
});

// DELETE /api/cms/pages/:id
registry.registerPath({
  method: "delete",
  path: "/api/cms/pages/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(
    deleteAndGetByIdSchema,
    "deleteAndGetByIdSchema",
    "delete",
  ),
  responses: createStandardResponses(),
});

// POST /api/cms/files
registry.registerPath({
  method: "post",
  path: "/api/cms/files",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(saveFileSchema, "saveFileSchema", "post"),
  responses: createStandardResponses(),
});

// DELETE /api/cms/deleteFile
registry.registerPath({
  method: "delete",
  path: "/api/cms/deleteFile",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: createRequest(deleteFileSchema, "deleteFileSchema", "delete"),
  responses: createStandardResponses(),
});
