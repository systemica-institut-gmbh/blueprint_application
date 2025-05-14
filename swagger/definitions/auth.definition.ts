import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import * as z from "zod";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  validateSignupSchema,
  validateOtpInitiationSchema,
  validateOtpInputSchema,
  validateGoogleFlowSchema,
  validateGoogleSchema,
  validateEmailSigninSchema,
  validateFactorSigninSchema,
  validateUpdateAuthPreferenceSchema,
  validateAccountRecoverySchema,
  validateGetRecoveryCodesSchema,
  validatePasskeySignupOptionSchema,
} from "@blueprint/backend/api/schemas/auth/authSchema";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@blueprint/backend/api/schemas/auth/passwordSchema";
import {
  disable2FASchema,
  validateOtpSchema,
  updateOtpSchema,
} from "@blueprint/backend/api/schemas/auth/totpSchema";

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
  path: "/api/auth/signup",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateSignupSchema,
        "validateSignupSchema",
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
      } else if (validateSignupSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateSignupSchema",
          validateSignupSchema,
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
  path: "/api/auth/signup/otp",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateOtpInitiationSchema,
        "validateOtpInitiationSchema",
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
      } else if (validateOtpInitiationSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateOtpInitiationSchema",
          validateOtpInitiationSchema,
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
  path: "/api/auth/signup/verify-otp",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateOtpInputSchema,
        "validateOtpInputSchema",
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
      } else if (validateOtpInputSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateOtpInputSchema",
          validateOtpInputSchema,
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
  path: "/api/auth/google",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateGoogleFlowSchema,
        "validateGoogleFlowSchema",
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
      } else if (validateGoogleFlowSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateGoogleFlowSchema",
          validateGoogleFlowSchema,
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
  path: "/api/auth/google/redirect",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "get";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateGoogleSchema,
        "validateGoogleSchema",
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
      } else if (validateGoogleSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateGoogleSchema",
          validateGoogleSchema,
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
  path: "/api/auth/signin/email",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateEmailSigninSchema,
        "validateEmailSigninSchema",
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
      } else if (validateEmailSigninSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateEmailSigninSchema",
          validateEmailSigninSchema,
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
  path: "/api/auth/signin/first-factor",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateFactorSigninSchema,
        "validateFactorSigninSchema",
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
      } else if (validateFactorSigninSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateFactorSigninSchema",
          validateFactorSigninSchema,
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
  path: "/api/auth/signin/second-factor",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateFactorSigninSchema,
        "validateFactorSigninSchema",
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
      } else if (validateFactorSigninSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateFactorSigninSchema",
          validateFactorSigninSchema,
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
  path: "/api/auth/preference",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateUpdateAuthPreferenceSchema,
        "validateUpdateAuthPreferenceSchema",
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
      } else if (validateUpdateAuthPreferenceSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateUpdateAuthPreferenceSchema",
          validateUpdateAuthPreferenceSchema,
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
  path: "/api/auth/recovery",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateAccountRecoverySchema,
        "validateAccountRecoverySchema",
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
      } else if (validateAccountRecoverySchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateAccountRecoverySchema",
          validateAccountRecoverySchema,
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
  path: "/api/auth/recovery/codes",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateGetRecoveryCodesSchema,
        "validateGetRecoveryCodesSchema",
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
      } else if (validateGetRecoveryCodesSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateGetRecoveryCodesSchema",
          validateGetRecoveryCodesSchema,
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
  path: "/api/auth/passkey/signup-options",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validatePasskeySignupOptionSchema,
        "validatePasskeySignupOptionSchema",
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
      } else if (validatePasskeySignupOptionSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validatePasskeySignupOptionSchema",
          validatePasskeySignupOptionSchema,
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
  path: "/api/auth/forgot-password",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        forgotPasswordSchema,
        "forgotPasswordSchema",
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
      } else if (forgotPasswordSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "forgotPasswordSchema",
          forgotPasswordSchema,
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
  method: "put",
  path: "/api/auth/reset-password",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "put";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        resetPasswordSchema,
        "resetPasswordSchema",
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
      } else if (resetPasswordSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "resetPasswordSchema",
          resetPasswordSchema,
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
  path: "/api/auth/disable-2fa",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        disable2FASchema,
        "disable2FASchema",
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
      } else if (disable2FASchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("disable2FASchema", disable2FASchema);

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
  path: "/api/auth/validate-otp",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        validateOtpSchema,
        "validateOtpSchema",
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
      } else if (validateOtpSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register(
          "validateOtpSchema",
          validateOtpSchema,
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
  path: "/api/auth/update-otp",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: (() => {
    const method = "post";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};

    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(
        updateOtpSchema,
        "updateOtpSchema",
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
      } else if (updateOtpSchema) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("updateOtpSchema", updateOtpSchema);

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
  path: "/api/auth/passkey/signin-options",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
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
  path: "/api/auth/get-totp",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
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
  path: "/api/auth/method-change",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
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
  path: "/api/auth/refresh",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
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
  path: "/api/auth/logout",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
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
