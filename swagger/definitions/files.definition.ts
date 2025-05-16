import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  getAllFilesSchema,
  getFileSchema,
  createFileSchema,
  updateFileSchema,
  deleteFileSchema,
} from "@blueprint/backend/api/schemas/file/fileSchema";

/**
 * Simplified Swagger Definition for Files
 *
 * This file contains OpenAPI path registrations for files-related endpoints.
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

// GET /api/files/
registry.registerPath({
  method: "get",
  path: "/api/files/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Files"],
  request: createRequest(getAllFilesSchema, "getAllFilesSchema", "get"),
  responses: createStandardResponses(),
});

// POST /api/files/:fileId
registry.registerPath({
  method: "post",
  path: "/api/files/:fileId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Files"],
  request: createRequest(getFileSchema, "getFileSchema", "post"),
  responses: createStandardResponses(),
});

// POST /api/files/
registry.registerPath({
  method: "post",
  path: "/api/files/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Files"],
  request: createRequest(createFileSchema, "createFileSchema", "post"),
  responses: createStandardResponses(),
});

// PATCH /api/files/:fileId
registry.registerPath({
  method: "patch",
  path: "/api/files/:fileId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Files"],
  request: createRequest(updateFileSchema, "updateFileSchema", "patch"),
  responses: createStandardResponses(),
});

// DELETE /api/files/:fileId
registry.registerPath({
  method: "delete",
  path: "/api/files/:fileId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Files"],
  request: createRequest(deleteFileSchema, "deleteFileSchema", "delete"),
  responses: createStandardResponses(),
});
