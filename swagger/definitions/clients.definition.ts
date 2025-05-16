import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  getAllClientsSchema,
  clientIdSchema,
  createClientSchema,
  updateClientSchema,
  updateClientDetailsSchema,
} from "@blueprint/backend/api/schemas/client/clientSchema";

/**
 * Simplified Swagger Definition for Clients
 *
 * This file contains OpenAPI path registrations for clients-related endpoints.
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

// GET /api/clients/
registry.registerPath({
  method: "get",
  path: "/api/clients/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Clients"],
  request: createRequest(getAllClientsSchema, "getAllClientsSchema", "get"),
  responses: createStandardResponses(),
});

// GET /api/clients/:id
registry.registerPath({
  method: "get",
  path: "/api/clients/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Clients"],
  request: createRequest(clientIdSchema, "clientIdSchema", "get"),
  responses: createStandardResponses(),
});

// POST /api/clients/
registry.registerPath({
  method: "post",
  path: "/api/clients/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Clients"],
  request: createRequest(createClientSchema, "createClientSchema", "post"),
  responses: createStandardResponses(),
});

// PATCH /api/clients/:id
registry.registerPath({
  method: "patch",
  path: "/api/clients/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Clients"],
  request: createRequest(updateClientSchema, "updateClientSchema", "patch"),
  responses: createStandardResponses(),
});

// DELETE /api/clients/:id
registry.registerPath({
  method: "delete",
  path: "/api/clients/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Clients"],
  request: createRequest(clientIdSchema, "clientIdSchema", "delete"),
  responses: createStandardResponses(),
});
