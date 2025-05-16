import { registry } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

/**
 * Creates a request body object for POST/PUT/PATCH methods
 * @param schema The schema object that may contain a body property
 * @param name The name to use when registering the schema
 * @returns A properly typed request body object or undefined
 */
export function createRequestBody(schema: any, name: string) {
  if (!schema?.shape?.body) return undefined;

  try {
    return {
      content: {
        "application/json": {
          schema: registry.register(`${name}_body`, schema.shape.body),
        },
      },
    };
  } catch (error) {
    console.error(`Error creating request body for ${name}:`, error);
    return undefined;
  }
}

/**
 * Creates a request object with properly typed components
 * @param schema The schema object that may contain body, params, and query
 * @param name The name to use when registering schemas
 * @param method The HTTP method (GET, POST, etc.)
 * @returns A properly typed request object
 */
export function createRequest(schema: any, name: string, method: string) {
  const request: Record<string, any> = {};

  // Only add body for non-GET/DELETE methods
  if (!["get", "delete"].includes(method.toLowerCase())) {
    const body = createRequestBody(schema, name);
    if (body) request.body = body;
  }

  // Try to register query parameters if they exist
  if (schema?.shape?.query) {
    try {
      request.query = schema.shape.query;
    } catch (error) {
      console.error(`Error registering query params for ${name}:`, error);
    }
  }

  // Try to register path parameters if they exist
  if (schema?.shape?.params) {
    try {
      request.params = schema.shape.params;
    } catch (error) {
      console.error(`Error registering path params for ${name}:`, error);
    }
  }

  return request;
}

/**
 * Creates a standard responses object with common HTTP status codes
 * @returns A responses object with common HTTP status codes
 */
export function createStandardResponses() {
  return {
    200: { description: "Successful." },
    201: { description: "Created." },
    204: { description: "No Content." },
    400: { description: "Bad Request." },
    401: { description: "Unauthorized." },
    403: { description: "Forbidden." },
    404: { description: "Not Found." },
    500: { description: "Internal Server Error." },
  };
}

/**
 * Creates documentation for a schema structure
 * @returns Documentation explaining the schema structure
 */
export function createSchemaDocumentation(entityName: string) {
  return `/**
 * Simplified Swagger Definition for ${entityName}
 * 
 * This file contains OpenAPI path registrations for ${entityName.toLowerCase()}-related endpoints.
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
 */`;
}
