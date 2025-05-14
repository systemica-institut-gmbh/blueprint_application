import { select, input, checkbox } from "@inquirer/prompts";
import {
  generateEntityDefinitions,
  analyzeRoutes,
  groupRoutesByEntity,
  createProject,
  Route,
} from "@blueprint/shared/utils/docs/swagger";
import * as fs from "fs";
import * as path from "path";
import chalk from "chalk";
import * as prettier from "prettier";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import * as z from "zod";

/**
 * A map of definition directories.
 * @type {Object.<string, string>}
 */
const definitionsDirMap: {
  [key: string]: string;
} = {
  UNSPECIFIED: path.join(process.cwd(), "definitions"),
  BLUEPRINT_BACKEND: path.join(process.cwd(), "definitions"),
  APPLICATION_BACKEND: path.join(process.cwd(), "definitions"),
};

/**
 * Asynchronously generates Swagger documentation by importing the generator module.
 *
 * This function dynamically imports the `generator` module located in the same directory
 * and executes it to generate the Swagger documentation for the application.
 *
 * @returns {Promise<void>} A promise that resolves when the Swagger documentation generation is complete.
 */
const generateSwaggerDocumentation = async () => {
  await import("./generator");
};

/**
 * Scans the routes and generates entity definitions based on the provided schema file paths.
 *
 * This function performs the following steps:
 * 1. Prompts the user to decide whether to skip generating a definition if it already exists.
 * 2. Prompts the user to decide whether to generate definitions without asking if they do not exist.
 * 3. Creates a ts-morph project using the specified TypeScript configuration file.
 * 4. Analyzes the routes in the specified API directory.
 * 5. Groups the routes by entity.
 * 6. Categorizes the routes by scope (e.g., UNSPECIFIED, BLUEPRINT_BACKEND, etc.).
 * 7. For each entity within each scope, checks if the definition file already exists and prompts the user to overwrite or skip.
 * 8. Generates the entity definitions based on user input.
 *
 * @async
 * @function scanAndGenerateDefinitions
 * @returns {Promise<void>} A promise that resolves when the definitions have been generated.
 */
const scanAndGenerateDefinitions = async () => {
  const shouldSkipDefinitionIfExists = await select({
    message: "Skip if definition file exists:",
    choices: [
      {
        name: "Yes",
        value: true,
      },
      {
        name: "No",
        value: false,
      },
    ],
  });

  const generateWithoutAsking = await select({
    message: "Generate without asking if definition file does not exist:",
    choices: [
      {
        name: "Yes",
        value: true,
      },
      {
        name: "No",
        value: false,
      },
    ],
  });

  console.log(chalk.blue("Analyzing routes in backend and blueprint..."));

  // Create project with backend's tsconfig (this will load the entire codebase)
  await createProject(path.join("..", "backend/tsconfig.json"));

  // Analyze routes from both /backend and /blueprint/backend entry points
  console.log(chalk.blue("Analyzing routes from backend..."));
  const backendRoutes = analyzeRoutes(
    "/api",
    path.join("..", "backend/api/routes/index.ts")
  );

  console.log(chalk.blue("Analyzing routes from blueprint backend..."));
  const blueprintRoutes = analyzeRoutes(
    "/api",
    path.join("..", "blueprint/backend/api/routes/index.ts")
  );

  // We now have two arrays of routes - one for backend and one for blueprint
  // Group the routes by entity
  const allRoutes = [...backendRoutes, ...blueprintRoutes];
  const groupedRoutes = groupRoutesByEntity(allRoutes);

  // Create a map to store routes by entity with their scopes
  // This allows us to combine routes from different scopes for the same entity
  const entityRoutesMap: {
    [entityName: string]: {
      [scope: string]: Route[];
    };
  } = {};

  // Categorize routes by entity and scope
  for (const entity in groupedRoutes) {
    entityRoutesMap[entity] = {};

    for (const route of groupedRoutes[entity]) {
      let scope = "UNSPECIFIED";

      if (!route.schemaFilePath) {
        console.log(chalk.bgRedBright("No schema file path for route"), route);
      } else {
        // Determine scope based on schema path
        const schemaPath = route.schemaFilePath;
        if (schemaPath.includes("blueprint/backend")) {
          scope = "BLUEPRINT_BACKEND";
        } else if (schemaPath.includes("backend")) {
          scope = "APPLICATION_BACKEND";
        }
      }

      // Add route to the appropriate scope for this entity
      if (!entityRoutesMap[entity][scope]) {
        entityRoutesMap[entity][scope] = [];
      }
      entityRoutesMap[entity][scope].push(route);
    }
  }

  // Create the definitions directory if it doesn't exist
  const definitionsDir = path.join(process.cwd(), "definitions");
  if (!fs.existsSync(definitionsDir)) {
    fs.mkdirSync(definitionsDir, { recursive: true });
  }

  // Generate a single definition file for each entity, including all scopes
  for (const entity in entityRoutesMap) {
    const definitionFilePath = path.join(
      definitionsDir,
      `${entity.toLowerCase()}.definition.ts`
    );

    // Check if definition file already exists
    if (fs.existsSync(definitionFilePath)) {
      if (shouldSkipDefinitionIfExists) {
        console.log(chalk.yellow(`Skipping existing definition for ${entity}`));
        continue;
      }

      const overwriteOption = await select({
        choices: [
          { name: "Overwrite", value: "overwrite" },
          { name: "Skip", value: "skip" },
        ],
        message: `Definition file for ${entity} already exists. Overwrite or Skip?`,
      });

      if (overwriteOption === "skip") {
        console.log(chalk.yellow(`Skipping definition for ${entity}`));
        continue;
      }
    }

    const generateDefinition = async () => {
      console.log(
        chalk.green(`Generating consolidated definition for ${entity}`)
      );

      // Generate content for all scopes in one file
      let content = `
import { registry, bearerAuth } from '@blueprint/shared/utils/docs/swagger';
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import * as z from "zod";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);\n\n`;

      // Track imports needed
      const importMap: { [key: string]: Set<string> } = {};

      // Process imports for each scope
      for (const scope in entityRoutesMap[entity]) {
        const routes = entityRoutesMap[entity][scope];

        // Collect imports for each route
        for (const route of routes) {
          if (!route.schemaFilePath) continue;

          // Get the actual schema file path
          const schemaFilePath = route.schemaFilePath;

          // Construct the correct import path based on the source location
          let importPath;

          if (schemaFilePath.includes("blueprint/backend")) {
            // Schema is from blueprint/backend
            importPath = `@blueprint/backend/${schemaFilePath.split("blueprint/backend/")[1].replace(/\.ts$/, "")}`;
          } else if (schemaFilePath.includes("backend")) {
            // Schema is from application backend
            importPath = `../backend/${schemaFilePath.split("backend/")[1].replace(/\.ts$/, "")}`;
          } else {
            // Fallback for any other paths - use a relative path
            importPath = path.posix
              .relative(definitionsDir, schemaFilePath)
              .replace(/\.ts$/, "");
          }

          if (!importMap[importPath]) {
            importMap[importPath] = new Set();
          }
          importMap[importPath].add(route.schemaImportName);
        }
      }

      // Generate import statements
      for (const [importPath, importNames] of Object.entries(importMap)) {
        content += `import { ${Array.from(importNames).join(", ")} } from '${importPath}';\n`;
      }

      // Add helper functions - ONLY ONCE
      content += `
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
    if (typeof obj.openapi === 'function') return obj;
    
    // If it's a Zod object, extend it with OpenAPI
    if (obj._def && typeof obj.describe === 'function') {
      extendZodWithOpenApi(z);
      return obj.openapi();
    }
    
    return obj;
  };
  
  try {
    // If schema has shape property with body, query, or params
    if (schema && typeof schema === 'object' && schema.shape) {
      const shape = schema.shape;
      const result: Record<string, any> = {};
      
      // Register each part that exists with OpenAPI assurance
      if (shape.body) {
        const safeBody = ensureOpenAPI(shape.body);
        result.body = registry.register(name ? name + "_body" : "body", safeBody);
      }

      if (shape.query) {
        const safeQuery = ensureOpenAPI(shape.query);
        result.query = registry.register(name ? name + "_query" : "query", safeQuery);
      }

      if (shape.params) {
        const safeParams = ensureOpenAPI(shape.params);
        result.params = registry.register(name ? name + "_params" : "params", safeParams);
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
\n\n`;

      // Generate path registrations for each scope
      for (const scope in entityRoutesMap[entity]) {
        const routes = entityRoutesMap[entity][scope];

        // Group routes by path and method within each scope
        const routeMap: { [key: string]: Route } = {};
        for (const route of routes) {
          const key = `${route.method.toLowerCase()}:${route.route}`;
          if (!routeMap[key] || !routeMap[key].schemaFilePath) {
            routeMap[key] = route;
          }
        }

        // Register each route with its scope in the summary
        for (const key in routeMap) {
          const route = routeMap[key];

          // Skip routes without schema
          if (!route.schemaFilePath || !route.schemaImportName) {
            content += `
registry.registerPath({
  method: "${route.method.toLowerCase()}",
  path: "${route.route}",
  summary: "[${scope}]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["${entity}"],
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
`;
            continue;
          }

          // Generate request block with proper typescript support
          content += `
registry.registerPath({
  method: "${route.method.toLowerCase()}",
  path: "${route.route}",
  summary: "[${scope}]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["${entity}"],
  request: (() => {
    const method = "${route.method.toLowerCase()}";
    const isGetOrDelete = ["get", "delete"].includes(method);
    const request: Record<string, any> = {};
    
    safeExecute(() => {
      // Get registered schemas
      const registeredSchemas = registerSchema(${route.schemaImportName}, "${route.schemaImportName}");
      
      if (registeredSchemas) {
        // For GET/DELETE methods - use query parameters
        if (isGetOrDelete && registeredSchemas.query) {
          request.query = { 
            schema: registeredSchemas.query 
          };
        }
        
        // For POST/PUT/PATCH methods - use request body
        if (!isGetOrDelete && registeredSchemas.body) {
          request.body = {
            content: {
              "application/json": { 
                schema: registeredSchemas.body 
              }
            }
          };
        }
        
        // For all methods - use path params if available
        if (registeredSchemas.params) {
          request.params = { 
            schema: registeredSchemas.params 
          };
        }
      } else if (${route.schemaImportName}) {
        // If no registered schemas but schema exists, register the whole schema
        const schema = registry.register("${route.schemaImportName}", ${route.schemaImportName});
        
        // For non-GET methods, assume it's a body request
        if (!isGetOrDelete) {
          request.body = {
            content: {
              "application/json": { 
                schema: schema 
              }
            }
          };
        } else {
          // For GET/DELETE methods, assume query parameters
          request.query = { 
            schema: schema 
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
`;
        }
      }

      // Format and save the file
      const formattedContent = await prettier.format(content, {
        parser: "typescript",
      });
      fs.writeFileSync(definitionFilePath, formattedContent, {
        encoding: "utf-8",
      });
      console.log(`Generated definition file at ${definitionFilePath}`);
    };

    generateDefinition();
  }
};

scanAndGenerateDefinitions();
