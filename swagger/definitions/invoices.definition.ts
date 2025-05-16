import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  getAllInvoicesSchema,
  getInvoiceByIdSchema,
  updateInvoiceSchema,
} from "@blueprint/backend/api/schemas/invoice/invoiceSchema";

/**
 * Simplified Swagger Definition for Invoices
 *
 * This file contains OpenAPI path registrations for invoices-related endpoints.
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

// GET /api/invoices/
registry.registerPath({
  method: "get",
  path: "/api/invoices/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Invoices"],
  request: createRequest(getAllInvoicesSchema, "getAllInvoicesSchema", "get"),
  responses: createStandardResponses(),
});

// GET /api/invoices/:id
registry.registerPath({
  method: "get",
  path: "/api/invoices/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Invoices"],
  request: createRequest(getInvoiceByIdSchema, "getInvoiceByIdSchema", "get"),
  responses: createStandardResponses(),
});

// PATCH /api/invoices/:id
registry.registerPath({
  method: "patch",
  path: "/api/invoices/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Invoices"],
  request: createRequest(updateInvoiceSchema, "updateInvoiceSchema", "patch"),
  responses: createStandardResponses(),
});
