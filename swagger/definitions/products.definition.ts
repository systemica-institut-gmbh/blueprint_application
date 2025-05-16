import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  getAllProductsSchema,
  getOrDeleteProductByIdSchema,
  productSchema,
} from "@blueprint/backend/api/schemas/product/productSchema";

/**
 * Simplified Swagger Definition for Products
 *
 * This file contains OpenAPI path registrations for products-related endpoints.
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

// GET /api/products/
registry.registerPath({
  method: "get",
  path: "/api/products/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Products"],
  request: createRequest(getAllProductsSchema, "getAllProductsSchema", "get"),
  responses: createStandardResponses(),
});

// GET /api/products/:id
registry.registerPath({
  method: "get",
  path: "/api/products/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Products"],
  request: createRequest(
    getOrDeleteProductByIdSchema,
    "getOrDeleteProductByIdSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// POST /api/products/
registry.registerPath({
  method: "post",
  path: "/api/products/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Products"],
  request: createRequest(productSchema, "productSchema", "post"),
  responses: createStandardResponses(),
});

// PATCH /api/products/:id
registry.registerPath({
  method: "patch",
  path: "/api/products/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Products"],
  request: createRequest(productSchema, "productSchema", "patch"),
  responses: createStandardResponses(),
});

// DELETE /api/products/:id
registry.registerPath({
  method: "delete",
  path: "/api/products/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Products"],
  request: createRequest(
    getOrDeleteProductByIdSchema,
    "getOrDeleteProductByIdSchema",
    "delete",
  ),
  responses: createStandardResponses(),
});
