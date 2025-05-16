import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import { createContactSchema } from "@blueprint/backend/api/schemas/contact/contactSchema";

/**
 * Simplified Swagger Definition for Contacts
 *
 * This file contains OpenAPI path registrations for contacts-related endpoints.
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

// POST /api/contacts/
registry.registerPath({
  method: "post",
  path: "/api/contacts/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Contacts"],
  request: createRequest(createContactSchema, "createContactSchema", "post"),
  responses: createStandardResponses(),
});
