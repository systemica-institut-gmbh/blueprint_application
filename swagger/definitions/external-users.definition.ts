import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import * as z from "zod";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  createNewUserSchema,
  changeStatusByIdSchema,
  updateUserByIdSchema,
  deleteUsersSchema,
  cipherSchema,
  dataBycipherSchema,
  getAllExternalUserSchema,
  getExternalByUserIdSchema,
} from "@blueprint/backend/api/schemas/user/externalUserSchema";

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
  path: "/api/external-users/",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        createNewUserSchema,
        "createNewUserSchema",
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
      } else if (createNewUserSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "createNewUserSchema",
          createNewUserSchema,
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
  path: "/api/external-users/:id/status",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        changeStatusByIdSchema,
        "changeStatusByIdSchema",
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
      } else if (changeStatusByIdSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "changeStatusByIdSchema",
          changeStatusByIdSchema,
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
  path: "/api/external-users/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateUserByIdSchema,
        "updateUserByIdSchema",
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
      } else if (updateUserByIdSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "updateUserByIdSchema",
          updateUserByIdSchema,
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
  path: "/api/external-users/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: (() => {
    const method = "delete";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteUsersSchema,
        "deleteUsersSchema",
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
      } else if (deleteUsersSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "deleteUsersSchema",
          deleteUsersSchema,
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
  path: "/api/external-users/ciphers",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(cipherSchema, "cipherSchema");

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
      } else if (cipherSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("cipherSchema", cipherSchema);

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
  path: "/api/external-users/:userId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["External-users"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getAllExternalUserSchema,
        "getAllExternalUserSchema",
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
      } else if (getAllExternalUserSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getAllExternalUserSchema",
          getAllExternalUserSchema,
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
