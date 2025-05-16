import fs from "fs";
import path from "path";
import yaml from "yaml";
import {
  OpenApiGeneratorV3,
  OpenAPIRegistry,
} from "@asteasolutions/zod-to-openapi";

import { registry } from "@blueprint/shared/utils/docs/swagger";

import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

extendZodWithOpenApi(z);

/**
 * Post-processes the generated OpenAPI document to correct common issues
 * - Fixes path parameter inconsistencies
 * - Ensures path parameters are properly defined
 */
const postProcessOpenApiDoc = (openApiDoc: any): any => {
  const fixedDoc = { ...openApiDoc };

  // Process each path in the document
  for (const [path, pathItemObj] of Object.entries(fixedDoc.paths || {})) {
    const pathItem = pathItemObj as Record<string, any>;
    const pathParams = extractPathParameters(path);

    // Skip if no path parameters and process operations to ensure no incorrectly classified path parameters
    if (pathParams.length === 0) {
      // Fix operations for paths with no parameters but might have misclassified parameters
      for (const [method, operationObj] of Object.entries(pathItem)) {
        if (method === "parameters") continue;

        const operation = operationObj as Record<string, any>;
        if (!operation.parameters) continue;

        // Convert any path parameters to query parameters when path has no parameters
        operation.parameters = operation.parameters.map((param: any) => {
          const newParam = { ...param };
          if (newParam.in === "path") {
            // This is definitely misclassified since path has no parameters
            newParam.in = "query";
            // If it was a required path param but path has no params, make it optional
            if (newParam.required === true) {
              newParam.required = false;
            }
          }
          return newParam;
        });
      }
      continue;
    }

    // Create/update path-level parameters object
    if (!pathItem.parameters) {
      pathItem.parameters = [];
    }

    // Get existing path parameter names at path level
    const existingPathParams = new Set(
      pathItem.parameters
        ?.filter((p: any) => p.in === "path")
        ?.map((p: any) => p.name) || []
    );

    // Clean up path-level parameters - ensure only valid path parameters
    pathItem.parameters = pathItem.parameters.filter((p: any) => {
      if (p.in === "path" && !pathParams.includes(p.name)) {
        // This is a path parameter that doesn't exist in the path
        // Convert it to a query parameter
        p.in = "query";
        if (p.required === true) {
          // Make it optional if it was a required path param but doesn't exist in path
          p.required = false;
        }
      }
      return true;
    });

    // Add missing path parameters at the path level
    for (const paramName of pathParams) {
      if (!existingPathParams.has(paramName)) {
        pathItem.parameters.push({
          name: paramName,
          in: "path",
          required: true,
          schema: { type: "string" },
        });
      }
    }

    // For each operation (GET, POST, etc.) in the path
    for (const [method, operationObj] of Object.entries(pathItem)) {
      if (method === "parameters") continue; // Skip the parameters property

      // Process parameters in this operation
      const operation = operationObj as Record<string, any>;
      if (!operation.parameters) operation.parameters = [];

      // Get existing parameter names in this operation
      const existingOpParams = new Set(
        operation.parameters
          .filter((p: any) => p.in === "path")
          .map((p: any) => p.name)
      );

      // Fix misclassified parameters
      operation.parameters = operation.parameters.map((param: any) => {
        const newParam = { ...param };
        if (newParam.in === "path" && !pathParams.includes(newParam.name)) {
          // Found a parameter name mismatch
          // If it's a parameter that doesn't exist in the path, convert to query
          newParam.in = "query";
          // If it was a required path param but doesn't exist in path, make it optional
          if (newParam.required === true) {
            newParam.required = false;
          }
        }
        return newParam;
      });

      // Ensure all path parameters are defined for this operation
      for (const paramName of pathParams) {
        if (!existingOpParams.has(paramName)) {
          // This path param is missing from this operation
          operation.parameters.push({
            name: paramName,
            in: "path",
            required: true,
            schema: { type: "string" },
          });
        }
      }
    }
  }

  // Convert Express-style paths (:param) to OpenAPI style ({param})
  const newPaths: Record<string, any> = {};
  for (const [expressPath, pathItem] of Object.entries(fixedDoc.paths || {})) {
    const openApiPath = expressPath.replace(/:([^/]+)/g, "{$1}");
    newPaths[openApiPath] = pathItem;
  }
  fixedDoc.paths = newPaths;

  // Fix specific problematic paths that might have been missed
  // Special case for /api/external-users/ciphers with userId parameter
  if (fixedDoc.paths["/api/external-users/ciphers"]) {
    const path = fixedDoc.paths["/api/external-users/ciphers"];
    for (const method of Object.keys(path)) {
      if (method === "parameters") continue;

      const operation = path[method];
      if (!operation.parameters) continue;

      operation.parameters = operation.parameters.map((param: any) => {
        // Handle userId parameter specifically
        if (param.name === "userId" && param.in === "path") {
          param.in = "query";
          if (param.required === true) {
            param.required = false;
          }
        }
        return param;
      });
    }
  }

  // Special case for /api/transactions/ with id parameter
  if (fixedDoc.paths["/api/transactions/"]) {
    const path = fixedDoc.paths["/api/transactions/"];
    for (const method of Object.keys(path)) {
      if (method === "parameters") continue;

      const operation = path[method];
      if (!operation.parameters) continue;

      operation.parameters = operation.parameters.map((param: any) => {
        // Handle id parameter specifically
        if (param.name === "id" && param.in === "path") {
          param.in = "query";
          if (param.required === true) {
            param.required = false;
          }
        }
        return param;
      });
    }
  }

  return fixedDoc;
};

/**
 * Extract path parameter names from an Express or OpenAPI path
 */
const extractPathParameters = (path: string): string[] => {
  const expressParams = (path.match(/:([^/]+)/g) || []).map((p) =>
    p.substring(1)
  );
  const openApiParams = (path.match(/{([^}]+)}/g) || []).map((p) =>
    p.substring(1, p.length - 1)
  );
  return [...expressParams, ...openApiParams];
};

/**
 * Import all schemas from both the current directory and definitions subdirectory
 */
const importAllSchemas = async () => {
  // First import the parent utils.ts file
  try {
    await import("./definitionUtils");
  } catch (error) {
    console.error("Error importing utils.ts:", error);
  }

  // Then import definition files from the definitions directory
  const definitionsDir = path.join(__dirname, "definitions");
  if (fs.existsSync(definitionsDir)) {
    try {
      const definitionFiles = fs
        .readdirSync(definitionsDir)
        .filter((file) => file.endsWith(".definition.ts"));

      // Use a for loop to await each import properly
      for (const file of definitionFiles) {
        try {
          await import(path.join(definitionsDir, file));
          console.log(`Successfully imported ${file}`);
        } catch (error) {
          console.error(`Error importing ${file}:`, error);
        }
      }
    } catch (error) {
      console.error("Error processing definition files:", error);
    }
  }
};

/**
 * Generates OpenAPI documentation from the registered schemas
 */
const generateOpenApiDocs = async () => {
  await importAllSchemas();

  // generate swagger docs from the registry
  const generator = new OpenApiGeneratorV3(registry.definitions);

  const docs = generator.generateDocument({
    openapi: "3.0.0",
    info: {
      version: "0.1.0",
      title: "Blueprint API",
      description: "API for Blueprint!",
    },
    servers: [
      {
        url: `${process.env.SERVICE_HOST ?? ""}/`,
      },
    ],
  });

  // Post-process the OpenAPI document to fix path parameter issues
  const fixedDocs = postProcessOpenApiDoc(docs);

  const fileContent = yaml.stringify(fixedDocs);

  fs.writeFileSync(`${__dirname}/output/openapi-docs.yml`, fileContent, {
    encoding: "utf-8",
  });
};

// Keep the ability to run directly
if (require.main === module) {
  generateOpenApiDocs();
}

// Export for importing from cli.ts
export default generateOpenApiDocs;
