import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  createCalDavEventSchema,
  getAllCalDavsSchema,
  getCalDavByIdSchema,
  updateCalDavSchema,
  deleteCalDavSchema,
  schedulingSettingsSchema,
  createAppointmentBookingSchema,
  getAvailableSlotsByDateSchema,
  getBookingDataByTokenSchema,
  updateAppointmentBookingSchema,
  deleteAppointmentBookingSchema,
  getAllBookingsByUserSchema,
  deleteUserSchedulingSchema,
  updateUserSchedulingSchema,
  createAvailabilitySchema,
} from "@blueprint/backend/api/schemas/calDav/calDavSchema";

/**
 * Simplified Swagger Definition for CalDavs
 *
 * This file contains OpenAPI path registrations for caldavs-related endpoints.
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

// POST /api/calDavs/events
registry.registerPath({
  method: "post",
  path: "/api/calDavs/events",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    createCalDavEventSchema,
    "createCalDavEventSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// GET /api/calDavs/events
registry.registerPath({
  method: "get",
  path: "/api/calDavs/events",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(getAllCalDavsSchema, "getAllCalDavsSchema", "get"),
  responses: createStandardResponses(),
});

// GET /api/calDavs/:calDavId
registry.registerPath({
  method: "get",
  path: "/api/calDavs/:calDavId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(getCalDavByIdSchema, "getCalDavByIdSchema", "get"),
  responses: createStandardResponses(),
});

// PATCH /api/calDavs/:calDavId
registry.registerPath({
  method: "patch",
  path: "/api/calDavs/:calDavId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(updateCalDavSchema, "updateCalDavSchema", "patch"),
  responses: createStandardResponses(),
});

// DELETE /api/calDavs/:calDavId
registry.registerPath({
  method: "delete",
  path: "/api/calDavs/:calDavId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(deleteCalDavSchema, "deleteCalDavSchema", "delete"),
  responses: createStandardResponses(),
});

// POST /api/calDavs/scheduling-settings
registry.registerPath({
  method: "post",
  path: "/api/calDavs/scheduling-settings",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    schedulingSettingsSchema,
    "schedulingSettingsSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// POST /api/calDavs/appointments
registry.registerPath({
  method: "post",
  path: "/api/calDavs/appointments",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    createAppointmentBookingSchema,
    "createAppointmentBookingSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// GET /api/calDavs/appointments/available-slots
registry.registerPath({
  method: "get",
  path: "/api/calDavs/appointments/available-slots",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    getAvailableSlotsByDateSchema,
    "getAvailableSlotsByDateSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// GET /api/calDavs/appointments/:token
registry.registerPath({
  method: "get",
  path: "/api/calDavs/appointments/:token",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    getBookingDataByTokenSchema,
    "getBookingDataByTokenSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// PATCH /api/calDavs/appointments/:token
registry.registerPath({
  method: "patch",
  path: "/api/calDavs/appointments/:token",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    updateAppointmentBookingSchema,
    "updateAppointmentBookingSchema",
    "patch",
  ),
  responses: createStandardResponses(),
});

// DELETE /api/calDavs/appointments/:token
registry.registerPath({
  method: "delete",
  path: "/api/calDavs/appointments/:token",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    deleteAppointmentBookingSchema,
    "deleteAppointmentBookingSchema",
    "delete",
  ),
  responses: createStandardResponses(),
});

// GET /api/calDavs/bookings/:creatorId
registry.registerPath({
  method: "get",
  path: "/api/calDavs/bookings/:creatorId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    getAllBookingsByUserSchema,
    "getAllBookingsByUserSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// DELETE /api/calDavs/scheduling/:id
registry.registerPath({
  method: "delete",
  path: "/api/calDavs/scheduling/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    deleteUserSchedulingSchema,
    "deleteUserSchedulingSchema",
    "delete",
  ),
  responses: createStandardResponses(),
});

// PATCH /api/calDavs/scheduling/:id
registry.registerPath({
  method: "patch",
  path: "/api/calDavs/scheduling/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    updateUserSchedulingSchema,
    "updateUserSchedulingSchema",
    "patch",
  ),
  responses: createStandardResponses(),
});

// POST /api/calDavs/:userId
registry.registerPath({
  method: "post",
  path: "/api/calDavs/:userId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: createRequest(
    createAvailabilitySchema,
    "createAvailabilitySchema",
    "post",
  ),
  responses: createStandardResponses(),
});
