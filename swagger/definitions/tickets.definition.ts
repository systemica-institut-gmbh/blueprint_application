import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  createTicketSchema,
  ticketsFilterSchema,
  ticketIdSchema,
  updateTicketTitleSchema,
  updateTicketCreatorSchema,
  getTicketsCountByStatusSchema,
  mergeTicketsSchema,
  createMessageSchema,
  ticketMessagesSchema,
  editMessageSchema,
  deleteMessageSchema,
  createNoteSchema,
  ticketNotesSchema,
  editNoteSchema,
  deleteNoteSchema,
  createTimeKeepingSchema,
  getAllTimeKeepingSchema,
  updateTimeKeepingSchema,
  deleteTimeKeepingSchema,
  updateTicketTimeKeepingSchema,
  getAllTimeEvaluationSchema,
  assignTicketOwnerSchema,
  getTicketOwnersSchema,
  updateAnonUserSchema,
  updateTicketStatusSchema,
  updateFollowUpDateSchema,
  deleteFollowUpDateSchema,
  ticketsCategorySchema,
  updateCategorySchema,
  deleteCategorySchema,
  getAllClassificationsSchema,
  updateClassificationSchema,
  deleteClassificationSchema,
  updateTicketIdPropertySchema,
} from "@blueprint/backend/api/schemas/ticket/ticketSchema";

/**
 * Simplified Swagger Definition for Tickets
 *
 * This file contains OpenAPI path registrations for tickets-related endpoints.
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

// POST /api/tickets/
registry.registerPath({
  method: "post",
  path: "/api/tickets/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(createTicketSchema, "createTicketSchema", "post"),
  responses: createStandardResponses(),
});

// GET /api/tickets/
registry.registerPath({
  method: "get",
  path: "/api/tickets/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(ticketsFilterSchema, "ticketsFilterSchema", "get"),
  responses: createStandardResponses(),
});

// GET /api/tickets/:id
registry.registerPath({
  method: "get",
  path: "/api/tickets/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(ticketIdSchema, "ticketIdSchema", "get"),
  responses: createStandardResponses(),
});

// PATCH /api/tickets/:id/title
registry.registerPath({
  method: "patch",
  path: "/api/tickets/:id/title",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    updateTicketTitleSchema,
    "updateTicketTitleSchema",
    "patch",
  ),
  responses: createStandardResponses(),
});

// PATCH /api/tickets/:id/ticketCreator
registry.registerPath({
  method: "patch",
  path: "/api/tickets/:id/ticketCreator",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    updateTicketCreatorSchema,
    "updateTicketCreatorSchema",
    "patch",
  ),
  responses: createStandardResponses(),
});

// GET /api/tickets/count/:ownerId
registry.registerPath({
  method: "get",
  path: "/api/tickets/count/:ownerId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    getTicketsCountByStatusSchema,
    "getTicketsCountByStatusSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// POST /api/tickets/merge
registry.registerPath({
  method: "post",
  path: "/api/tickets/merge",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(mergeTicketsSchema, "mergeTicketsSchema", "post"),
  responses: createStandardResponses(),
});

// POST /api/tickets/:id
registry.registerPath({
  method: "post",
  path: "/api/tickets/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(createMessageSchema, "createMessageSchema", "post"),
  responses: createStandardResponses(),
});

// PATCH /api/tickets/:id
registry.registerPath({
  method: "patch",
  path: "/api/tickets/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(editMessageSchema, "editMessageSchema", "patch"),
  responses: createStandardResponses(),
});

// DELETE /api/tickets/:id
registry.registerPath({
  method: "delete",
  path: "/api/tickets/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(deleteMessageSchema, "deleteMessageSchema", "delete"),
  responses: createStandardResponses(),
});

// POST /api/tickets/:id/notes
registry.registerPath({
  method: "post",
  path: "/api/tickets/:id/notes",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(createNoteSchema, "createNoteSchema", "post"),
  responses: createStandardResponses(),
});

// GET /api/tickets/:id/notes
registry.registerPath({
  method: "get",
  path: "/api/tickets/:id/notes",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(ticketNotesSchema, "ticketNotesSchema", "get"),
  responses: createStandardResponses(),
});

// PATCH /api/tickets/:id/notes/:noteId
registry.registerPath({
  method: "patch",
  path: "/api/tickets/:id/notes/:noteId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(editNoteSchema, "editNoteSchema", "patch"),
  responses: createStandardResponses(),
});

// DELETE /api/tickets/:ticketId/notes/:noteId
registry.registerPath({
  method: "delete",
  path: "/api/tickets/:ticketId/notes/:noteId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(deleteNoteSchema, "deleteNoteSchema", "delete"),
  responses: createStandardResponses(),
});

// POST /api/tickets/:ticketId
registry.registerPath({
  method: "post",
  path: "/api/tickets/:ticketId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    createTimeKeepingSchema,
    "createTimeKeepingSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// GET /api/tickets/:ticketId
registry.registerPath({
  method: "get",
  path: "/api/tickets/:ticketId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    getAllTimeKeepingSchema,
    "getAllTimeKeepingSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// POST /api/tickets/:timeKeepingId
registry.registerPath({
  method: "post",
  path: "/api/tickets/:timeKeepingId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    updateTimeKeepingSchema,
    "updateTimeKeepingSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// DELETE /api/tickets/:timeKeepingId
registry.registerPath({
  method: "delete",
  path: "/api/tickets/:timeKeepingId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    deleteTimeKeepingSchema,
    "deleteTimeKeepingSchema",
    "delete",
  ),
  responses: createStandardResponses(),
});

// GET /api/tickets/timekeeping/evaluation
registry.registerPath({
  method: "get",
  path: "/api/tickets/timekeeping/evaluation",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    getAllTimeEvaluationSchema,
    "getAllTimeEvaluationSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// GET /api/tickets/owners
registry.registerPath({
  method: "get",
  path: "/api/tickets/owners",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(getTicketOwnersSchema, "getTicketOwnersSchema", "get"),
  responses: createStandardResponses(),
});

// PATCH /api/tickets/:anonUserId
registry.registerPath({
  method: "patch",
  path: "/api/tickets/:anonUserId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(updateAnonUserSchema, "updateAnonUserSchema", "patch"),
  responses: createStandardResponses(),
});

// PATCH /api/tickets/:ticketId
registry.registerPath({
  method: "patch",
  path: "/api/tickets/:ticketId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    updateTicketStatusSchema,
    "updateTicketStatusSchema",
    "patch",
  ),
  responses: createStandardResponses(),
});

// DELETE /api/tickets/:ticketId
registry.registerPath({
  method: "delete",
  path: "/api/tickets/:ticketId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    deleteFollowUpDateSchema,
    "deleteFollowUpDateSchema",
    "delete",
  ),
  responses: createStandardResponses(),
});

// GET /api/tickets/categories
registry.registerPath({
  method: "get",
  path: "/api/tickets/categories",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(ticketsCategorySchema, "ticketsCategorySchema", "get"),
  responses: createStandardResponses(),
});

// GET /api/tickets/:classificationNumber
registry.registerPath({
  method: "get",
  path: "/api/tickets/:classificationNumber",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: createRequest(
    getAllClassificationsSchema,
    "getAllClassificationsSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// PATCH /api/tickets/:id/ticketId
registry.registerPath({
  method: "patch",
  path: "/api/tickets/:id/ticketId",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  responses: createStandardResponses(),
});

// GET /api/tickets/id-properties
registry.registerPath({
  method: "get",
  path: "/api/tickets/id-properties",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  responses: createStandardResponses(),
});

// GET /api/tickets/id-property-values
registry.registerPath({
  method: "get",
  path: "/api/tickets/id-property-values",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  responses: createStandardResponses(),
});

// DELETE /api/tickets/:ticketId
registry.registerPath({
  method: "delete",
  path: "/api/tickets/:ticketId",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  responses: createStandardResponses(),
});
