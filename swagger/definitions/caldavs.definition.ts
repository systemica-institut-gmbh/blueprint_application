import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import * as z from "zod";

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
  path: "/api/calDavs/events",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        createCalDavEventSchema,
        "createCalDavEventSchema",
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
      } else if (createCalDavEventSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "createCalDavEventSchema",
          createCalDavEventSchema,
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
  path: "/api/calDavs/events",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getAllCalDavsSchema,
        "getAllCalDavsSchema",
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
      } else if (getAllCalDavsSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getAllCalDavsSchema",
          getAllCalDavsSchema,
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
  path: "/api/calDavs/:calDavId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getCalDavByIdSchema,
        "getCalDavByIdSchema",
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
      } else if (getCalDavByIdSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getCalDavByIdSchema",
          getCalDavByIdSchema,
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
  path: "/api/calDavs/:calDavId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateCalDavSchema,
        "updateCalDavSchema",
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
      } else if (updateCalDavSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "updateCalDavSchema",
          updateCalDavSchema,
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
  path: "/api/calDavs/:calDavId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "delete";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteCalDavSchema,
        "deleteCalDavSchema",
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
      } else if (deleteCalDavSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "deleteCalDavSchema",
          deleteCalDavSchema,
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
  path: "/api/calDavs/scheduling-settings",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        schedulingSettingsSchema,
        "schedulingSettingsSchema",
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
      } else if (schedulingSettingsSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "schedulingSettingsSchema",
          schedulingSettingsSchema,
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
  path: "/api/calDavs/appointments",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        createAppointmentBookingSchema,
        "createAppointmentBookingSchema",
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
      } else if (createAppointmentBookingSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "createAppointmentBookingSchema",
          createAppointmentBookingSchema,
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
  path: "/api/calDavs/appointments/available-slots",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getAvailableSlotsByDateSchema,
        "getAvailableSlotsByDateSchema",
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
      } else if (getAvailableSlotsByDateSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getAvailableSlotsByDateSchema",
          getAvailableSlotsByDateSchema,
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
  path: "/api/calDavs/appointments/:token",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getBookingDataByTokenSchema,
        "getBookingDataByTokenSchema",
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
      } else if (getBookingDataByTokenSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getBookingDataByTokenSchema",
          getBookingDataByTokenSchema,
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
  path: "/api/calDavs/appointments/:token",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateAppointmentBookingSchema,
        "updateAppointmentBookingSchema",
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
      } else if (updateAppointmentBookingSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "updateAppointmentBookingSchema",
          updateAppointmentBookingSchema,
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
  path: "/api/calDavs/appointments/:token",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "delete";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteAppointmentBookingSchema,
        "deleteAppointmentBookingSchema",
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
      } else if (deleteAppointmentBookingSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "deleteAppointmentBookingSchema",
          deleteAppointmentBookingSchema,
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
  path: "/api/calDavs/bookings/:creatorId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getAllBookingsByUserSchema,
        "getAllBookingsByUserSchema",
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
      } else if (getAllBookingsByUserSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getAllBookingsByUserSchema",
          getAllBookingsByUserSchema,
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
  path: "/api/calDavs/scheduling/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "delete";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteUserSchedulingSchema,
        "deleteUserSchedulingSchema",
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
      } else if (deleteUserSchedulingSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "deleteUserSchedulingSchema",
          deleteUserSchedulingSchema,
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
  path: "/api/calDavs/scheduling/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateUserSchedulingSchema,
        "updateUserSchedulingSchema",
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
      } else if (updateUserSchedulingSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "updateUserSchedulingSchema",
          updateUserSchedulingSchema,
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
  path: "/api/calDavs/:userId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CalDavs"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        createAvailabilitySchema,
        "createAvailabilitySchema",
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
      } else if (createAvailabilitySchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "createAvailabilitySchema",
          createAvailabilitySchema,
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
