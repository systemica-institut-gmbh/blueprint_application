import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import * as z from "zod";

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
 * Helper function for error handling when processing schemas
 * @param fn The function to execute
 * @param fallback Fallback value if the function throws
 */
function safeExecute<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch (error) {
    console.error("Error processing schema:", error);
    return fallback;
  }
}

/**
 * Register schemas with OpenAPI
 * @param schema The schema to register
 * @param name Optional name for the schema
 */
function registerSchema(schema: any, name?: string): any {
  if (!schema) return null;

  // Ensure the schema has the openapi method
  const ensureOpenAPI = (obj: any) => {
    if (!obj) return obj;

    // If already has openapi method, return as is
    if (typeof obj.openapi === "function") return obj;

    // If it's a Zod object, extend it with OpenAPI
    if (obj._def && typeof obj.describe === "function") {
      extendZodWithOpenApi(z);
      return obj.openapi();
    }

    return obj;
  };

  try {
    // If schema has shape property with body, query, or params
    if (schema && typeof schema === "object" && schema.shape) {
      const shape = schema.shape;
      const result: Record<string, any> = {};

      // Register each part that exists with OpenAPI assurance
      if (shape.body) {
        const safeBody = ensureOpenAPI(shape.body);
        result.body = registry.register(
          name ? name + "_body" : "body",
          safeBody,
        );
      }

      if (shape.query) {
        const safeQuery = ensureOpenAPI(shape.query);
        result.query = registry.register(
          name ? name + "_query" : "query",
          safeQuery,
        );
      }

      if (shape.params) {
        const safeParams = ensureOpenAPI(shape.params);
        result.params = registry.register(
          name ? name + "_params" : "params",
          safeParams,
        );
      }

      return Object.keys(result).length > 0 ? result : null;
    }

    // Default case - ensure schema has openapi and register
    const safeSchema = ensureOpenAPI(schema);
    return registry.register(name || "schema", safeSchema);
  } catch (error) {
    console.error("Error registering schema:", error);
    return null;
  }
}

registry.registerPath({
  method: "post",
  path: "/api/tickets/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        createTicketSchema,
        "createTicketSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (createTicketSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "createTicketSchema",
          createTicketSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        ticketsFilterSchema,
        "ticketsFilterSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (ticketsFilterSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "ticketsFilterSchema",
          ticketsFilterSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        ticketIdSchema,
        "ticketIdSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (ticketIdSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("ticketIdSchema", ticketIdSchema);

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/tickets/:id/title",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateTicketTitleSchema,
        "updateTicketTitleSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (updateTicketTitleSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "updateTicketTitleSchema",
          updateTicketTitleSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/tickets/:id/ticketCreator",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateTicketCreatorSchema,
        "updateTicketCreatorSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (updateTicketCreatorSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "updateTicketCreatorSchema",
          updateTicketCreatorSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/count/:ownerId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getTicketsCountByStatusSchema,
        "getTicketsCountByStatusSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (getTicketsCountByStatusSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getTicketsCountByStatusSchema",
          getTicketsCountByStatusSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/tickets/merge",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        mergeTicketsSchema,
        "mergeTicketsSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (mergeTicketsSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "mergeTicketsSchema",
          mergeTicketsSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/tickets/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        createMessageSchema,
        "createMessageSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (createMessageSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "createMessageSchema",
          createMessageSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/tickets/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        editMessageSchema,
        "editMessageSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (editMessageSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "editMessageSchema",
          editMessageSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/tickets/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "delete";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteMessageSchema,
        "deleteMessageSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (deleteMessageSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "deleteMessageSchema",
          deleteMessageSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/tickets/:id/notes",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        createNoteSchema,
        "createNoteSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (createNoteSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("createNoteSchema", createNoteSchema);

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/:id/notes",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        ticketNotesSchema,
        "ticketNotesSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (ticketNotesSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "ticketNotesSchema",
          ticketNotesSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/tickets/:id/notes/:noteId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        editNoteSchema,
        "editNoteSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (editNoteSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("editNoteSchema", editNoteSchema);

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/tickets/:ticketId/notes/:noteId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "delete";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteNoteSchema,
        "deleteNoteSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (deleteNoteSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("deleteNoteSchema", deleteNoteSchema);

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/tickets/:ticketId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        createTimeKeepingSchema,
        "createTimeKeepingSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (createTimeKeepingSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "createTimeKeepingSchema",
          createTimeKeepingSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/:ticketId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getAllTimeKeepingSchema,
        "getAllTimeKeepingSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (getAllTimeKeepingSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getAllTimeKeepingSchema",
          getAllTimeKeepingSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/tickets/:timeKeepingId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateTimeKeepingSchema,
        "updateTimeKeepingSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (updateTimeKeepingSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "updateTimeKeepingSchema",
          updateTimeKeepingSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/tickets/:timeKeepingId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "delete";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteTimeKeepingSchema,
        "deleteTimeKeepingSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (deleteTimeKeepingSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "deleteTimeKeepingSchema",
          deleteTimeKeepingSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/timekeeping/evaluation",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getAllTimeEvaluationSchema,
        "getAllTimeEvaluationSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (getAllTimeEvaluationSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getAllTimeEvaluationSchema",
          getAllTimeEvaluationSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/owners",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getTicketOwnersSchema,
        "getTicketOwnersSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (getTicketOwnersSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getTicketOwnersSchema",
          getTicketOwnersSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/tickets/:anonUserId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateAnonUserSchema,
        "updateAnonUserSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (updateAnonUserSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "updateAnonUserSchema",
          updateAnonUserSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/tickets/:ticketId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateTicketStatusSchema,
        "updateTicketStatusSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (updateTicketStatusSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "updateTicketStatusSchema",
          updateTicketStatusSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/tickets/:ticketId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "delete";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteFollowUpDateSchema,
        "deleteFollowUpDateSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (deleteFollowUpDateSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "deleteFollowUpDateSchema",
          deleteFollowUpDateSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/categories",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        ticketsCategorySchema,
        "ticketsCategorySchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (ticketsCategorySchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "ticketsCategorySchema",
          ticketsCategorySchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/:classificationNumber",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getAllClassificationsSchema,
        "getAllClassificationsSchema",
      );

      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = {
            schema: registeredSchemas.query,
          };
        }

        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": {
                schema: registeredSchemas.body,
              },
            },
          };
        }

        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = {
            schema: registeredSchemas.params,
          };
        }
      } else if (getAllClassificationsSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getAllClassificationsSchema",
          getAllClassificationsSchema,
        );

        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": {
                schema: schema,
              },
            },
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = {
            schema: schema,
          };
        }
      }
    }, null);

    return request;
  })(),
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/tickets/:id/ticketId",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/id-properties",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/tickets/id-property-values",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/tickets/:ticketId",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Tickets"],
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});
