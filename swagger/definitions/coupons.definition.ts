import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  getAllCouponsSchema,
  couponIdSchema,
  createCouponSchema,
  updateCouponSchema,
} from "@blueprint/backend/api/schemas/coupon/couponSchema";

/**
 * Simplified Swagger Definition for Coupons
 *
 * This file contains OpenAPI path registrations for coupons-related endpoints.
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

// GET /api/coupons/
registry.registerPath({
  method: "get",
  path: "/api/coupons/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Coupons"],
  request: createRequest(getAllCouponsSchema, "getAllCouponsSchema", "get"),
  responses: createStandardResponses(),
});

// GET /api/coupons/:id
registry.registerPath({
  method: "get",
  path: "/api/coupons/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Coupons"],
  request: createRequest(couponIdSchema, "couponIdSchema", "get"),
  responses: createStandardResponses(),
});

// POST /api/coupons/
registry.registerPath({
  method: "post",
  path: "/api/coupons/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Coupons"],
  request: createRequest(createCouponSchema, "createCouponSchema", "post"),
  responses: createStandardResponses(),
});

// PATCH /api/coupons/:id
registry.registerPath({
  method: "patch",
  path: "/api/coupons/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Coupons"],
  request: createRequest(updateCouponSchema, "updateCouponSchema", "patch"),
  responses: createStandardResponses(),
});
