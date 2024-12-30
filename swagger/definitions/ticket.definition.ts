import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

import {
  createTicketSchema,
  ticketsFilterSchema,
  ticketIdSchema,
  updateTicketTitleSchema,
  updateTicketCreatorSchema,
  updateTicketIdNameSchema,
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
  deleteTicketIdPropertySchema,
} from "@blueprint/backend/api/schemas/ticketSchema";

registry.registerPath({
  method: "post",
  path: "/api/ticket/createNewTicket",
  summary: "[POST] /api/ticket/createNewTicket",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: createTicketSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/getTickets",
  summary: "[GET] /api/ticket/getTickets",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: ticketsFilterSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/getTicket/:ticketId",
  summary: "[GET] /api/ticket/getTicket/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: ticketIdSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/updateTicketTitle/:ticketId",
  summary: "[POST] /api/ticket/updateTicketTitle/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateTicketTitleSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/ticket/updateTicketCreator",
  summary: "[PATCH] /api/ticket/updateTicketCreator",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateTicketCreatorSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/ticket/updateTicketId",
  summary: "[PATCH] /api/ticket/updateTicketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateTicketIdNameSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/getTicketsCountByStatus",
  summary: "[POST] /api/ticket/getTicketsCountByStatus",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: getTicketsCountByStatusSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/merge",
  summary: "[POST] /api/ticket/merge",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: mergeTicketsSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/createTicketMessage/:ticketId",
  summary: "[POST] /api/ticket/createTicketMessage/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: createMessageSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/getTicketMessages/:ticketId",
  summary: "[GET] /api/ticket/getTicketMessages/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: ticketMessagesSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/updateTicketMessage/:messageId",
  summary: "[POST] /api/ticket/updateTicketMessage/:messageId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: editMessageSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/ticket/deleteTicketMessage/:messageId",
  summary: "[DELETE] /api/ticket/deleteTicketMessage/:messageId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: deleteMessageSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/createTicketNote/:ticketId",
  summary: "[POST] /api/ticket/createTicketNote/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: createNoteSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/getTicketNotes/:ticketId",
  summary: "[GET] /api/ticket/getTicketNotes/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: ticketNotesSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/updateTicketNote/:noteId",
  summary: "[POST] /api/ticket/updateTicketNote/:noteId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: editNoteSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/ticket/deleteTicketNote/:noteId",
  summary: "[DELETE] /api/ticket/deleteTicketNote/:noteId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: deleteNoteSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/createTicketTimekeeping/:ticketId",
  summary: "[POST] /api/ticket/createTicketTimekeeping/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: createTimeKeepingSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/getTicketTimekeepings/:ticketId",
  summary: "[GET] /api/ticket/getTicketTimekeepings/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: getAllTimeKeepingSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/updateTicketTimekeeping/:timeKeepingId",
  summary: "[POST] /api/ticket/updateTicketTimekeeping/:timeKeepingId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateTimeKeepingSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/ticket/deleteTicketTimekeeping/:timeKeepingId",
  summary: "[DELETE] /api/ticket/deleteTicketTimekeeping/:timeKeepingId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: deleteTimeKeepingSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/ticket/updateTicketTimekeeping",
  summary: "[PATCH] /api/ticket/updateTicketTimekeeping",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateTicketTimeKeepingSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/getAllTimeEvaluation",
  summary: "[GET] /api/ticket/getAllTimeEvaluation",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: getAllTimeEvaluationSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/assignTicketOwner/:ticketId",
  summary: "[POST] /api/ticket/assignTicketOwner/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: assignTicketOwnerSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/ticketOwners",
  summary: "[GET] /api/ticket/ticketOwners",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: getTicketOwnersSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/updateAnonUser",
  summary: "[POST] /api/ticket/updateAnonUser",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateAnonUserSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/updateTicketStatus/:ticketId",
  summary: "[POST] /api/ticket/updateTicketStatus/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateTicketStatusSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/updateFollowUpDate/:ticketId",
  summary: "[POST] /api/ticket/updateFollowUpDate/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateFollowUpDateSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/ticket/deleteFollowUpDate/:ticketId",
  summary: "[DELETE] /api/ticket/deleteFollowUpDate/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: deleteFollowUpDateSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/getCategories",
  summary: "[GET] /api/ticket/getCategories",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: ticketsCategorySchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/updateCategory/:ticketId",
  summary: "[POST] /api/ticket/updateCategory/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateCategorySchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/ticket/deleteCategory/:ticketId",
  summary: "[DELETE] /api/ticket/deleteCategory/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: deleteCategorySchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/getClassifications/:classificationNumber",
  summary: "[GET] /api/ticket/getClassifications/:classificationNumber",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: getAllClassificationsSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/ticket/updateClassification/:ticketId",
  summary: "[POST] /api/ticket/updateClassification/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateClassificationSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/ticket/deleteClassification/:ticketId",
  summary: "[DELETE] /api/ticket/deleteClassification/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: deleteClassificationSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/getTicketIdProperties",
  summary: "[GET] /api/ticket/getTicketIdProperties",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/ticket/getAllIdPropertyValues",
  summary: "[GET] /api/ticket/getAllIdPropertyValues",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/ticket/updateTicketIdProperty/:ticketId",
  summary: "[PATCH] /api/ticket/updateTicketIdProperty/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateTicketIdPropertySchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/ticket/deleteTicketIdProperty/:ticketId",
  summary: "[DELETE] /api/ticket/deleteTicketIdProperty/:ticketId",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Ticket"],
  request: {
    query: deleteTicketIdPropertySchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
