import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import * as z from "zod";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  saveSchema,
  getAllPagesSchema,
  getAllPagesByTypeSchema,
  getPageByUrlTxtSchema,
  deleteAndGetByIdSchema,
  checkPageExistSchema,
  updateSettingsSchema,
  updateKitSchema,
  saveFileSchema,
  deleteFileSchema,
} from "@blueprint/backend/api/schemas/cms/cmsSchema";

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
  path: "/api/cms/pages",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(saveSchema, "saveSchema");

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
      } else if (saveSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("saveSchema", saveSchema);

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
  path: "/api/cms/pages",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getAllPagesSchema,
        "getAllPagesSchema",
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
      } else if (getAllPagesSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getAllPagesSchema",
          getAllPagesSchema,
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
  path: "/api/cms/pages/by-type",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getAllPagesByTypeSchema,
        "getAllPagesByTypeSchema",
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
      } else if (getAllPagesByTypeSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getAllPagesByTypeSchema",
          getAllPagesByTypeSchema,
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
  path: "/api/cms/pages/by-url-text",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        getPageByUrlTxtSchema,
        "getPageByUrlTxtSchema",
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
      } else if (getPageByUrlTxtSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "getPageByUrlTxtSchema",
          getPageByUrlTxtSchema,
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
  path: "/api/cms/pages/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteAndGetByIdSchema,
        "deleteAndGetByIdSchema",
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
      } else if (deleteAndGetByIdSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "deleteAndGetByIdSchema",
          deleteAndGetByIdSchema,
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
  path: "/api/cms/pages/exists",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        checkPageExistSchema,
        "checkPageExistSchema",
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
      } else if (checkPageExistSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "checkPageExistSchema",
          checkPageExistSchema,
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
  path: "/api/cms/update-settings",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateSettingsSchema,
        "updateSettingsSchema",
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
      } else if (updateSettingsSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "updateSettingsSchema",
          updateSettingsSchema,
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
  path: "/api/cms/update-kit",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "patch";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateKitSchema,
        "updateKitSchema",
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
      } else if (updateKitSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("updateKitSchema", updateKitSchema);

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
  path: "/api/cms/pages/:id",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "delete";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteAndGetByIdSchema,
        "deleteAndGetByIdSchema",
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
      } else if (deleteAndGetByIdSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "deleteAndGetByIdSchema",
          deleteAndGetByIdSchema,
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
  path: "/api/cms/files",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        saveFileSchema,
        "saveFileSchema",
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
      } else if (saveFileSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("saveFileSchema", saveFileSchema);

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
  path: "/api/cms/deleteFile",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: (() => {
    const method = "delete";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        deleteFileSchema,
        "deleteFileSchema",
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
      } else if (deleteFileSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("deleteFileSchema", deleteFileSchema);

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
