import * as fs from "fs";
import * as path from "path";
import * as yaml from "yaml";
import chalk from "chalk";

// Path to the definitions directory
const definitionsDir = path.join(__dirname, "definitions");
const outputDir = path.join(__dirname, "output");
const outputFile = path.join(outputDir, "swagger.yml");

console.log(chalk.blue("Starting Swagger documentation generation..."));
console.log(
  chalk.green("✓ Using consolidated definitions from swagger/definitions")
);
console.log(
  chalk.green("✓ One file per entity with scope indicated in summary field")
);

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Get all definition files
const definitionFiles = fs
  .readdirSync(definitionsDir)
  .filter((file) => file.endsWith(".definition.ts"));

// Process each definition file
console.log(chalk.blue("Processing definition files..."));

// Main asynchronous function to process definitions and generate Swagger
(async () => {
  try {
    // Create basic Swagger structure
    const swagger = {
      openapi: "3.0.0",
      info: {
        title: "Blueprint Application API",
        version: "1.0.0",
        description: "API documentation for the Blueprint Application",
      },
      servers: [
        {
          url: "/api",
          description: "API server",
        },
      ],
      components: {
        schemas: {},
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
          },
        },
      },
      paths: {},
    };

    // Parse each definition file
    for (const file of definitionFiles) {
      try {
        // Read the file content
        const filePath = path.join(definitionsDir, file);
        const fileContent = fs.readFileSync(filePath, "utf8");

        // Extract paths data from the file using regex
        extractPathsFromFile(fileContent, swagger);

        console.log(chalk.green(`✓ Processed ${file}`));
      } catch (error) {
        console.error(`Error processing file ${file}:`, error);
      }
    }

    // Write the Swagger file
    fs.writeFileSync(outputFile, yaml.stringify(swagger), "utf8");
    console.log(chalk.green("✓ Swagger documentation generated successfully"));

    // Enhance the paths with proper parameters
    await enhanceSwaggerPaths();
  } catch (error) {
    console.error("Error in Swagger generation process:", error);
  }
})();

/**
 * Extract paths from the definition file content
 * @param fileContent The content of the definition file
 * @param swagger The Swagger object to update
 */
function extractPathsFromFile(fileContent: string, swagger: any) {
  // Extract registerPath calls using a more lenient regex
  // The pattern now looks for blocks that start with registerPath and include path and method
  const registerPathPattern =
    /registry\.registerPath\(\s*\{([^{]*?path\s*:\s*['"].*?['"][^{]*?method\s*:\s*['"].*?['"][^}]*?)\}\s*\)/g;

  // Use string.match to find all occurrences
  const matches = fileContent.match(registerPathPattern);

  if (!matches) {
    console.log(chalk.yellow(`No paths found in file using standard pattern`));

    // Try an alternative approach - look for any path and method combinations
    const pathPattern = /path\s*:\s*['"]([^'"]+)['"]/g;
    const methodPattern = /method\s*:\s*['"]([^'"]+)['"]/g;
    const tagPattern = /tags\s*:\s*\[\s*['"]([^'"]+)['"]/g;
    const summaryPattern = /summary\s*:\s*['"]([^'"]+)['"]/g;

    let pathMatch;
    let pathMatches = [];
    while ((pathMatch = pathPattern.exec(fileContent)) !== null) {
      pathMatches.push({
        type: "path",
        value: pathMatch[1],
        index: pathMatch.index,
      });
    }

    let methodMatch;
    let methodMatches = [];
    while ((methodMatch = methodPattern.exec(fileContent)) !== null) {
      methodMatches.push({
        type: "method",
        value: methodMatch[1],
        index: methodMatch.index,
      });
    }

    let tagMatch;
    let tagMatches = [];
    while ((tagMatch = tagPattern.exec(fileContent)) !== null) {
      tagMatches.push({
        type: "tag",
        value: tagMatch[1],
        index: tagMatch.index,
      });
    }

    let summaryMatch;
    let summaryMatches = [];
    while ((summaryMatch = summaryPattern.exec(fileContent)) !== null) {
      summaryMatches.push({
        type: "summary",
        value: summaryMatch[1],
        index: summaryMatch.index,
      });
    }

    // Sort all matches by their position in the file
    const allMatches = [
      ...pathMatches,
      ...methodMatches,
      ...tagMatches,
      ...summaryMatches,
    ].sort((a, b) => a.index - b.index);

    // Try to group matches that are close together as belonging to the same endpoint
    const endpoints = [];
    let currentEndpoint: any = {};
    let lastIndex = -1000; // Initial offset

    for (const match of allMatches) {
      // If this match is far from the previous one, it's likely a new endpoint
      if (match.index - lastIndex > 500) {
        if (currentEndpoint.path && currentEndpoint.method) {
          endpoints.push({ ...currentEndpoint });
        }
        currentEndpoint = {};
      }

      currentEndpoint[match.type] = match.value;
      lastIndex = match.index;
    }

    // Add the last endpoint if it exists
    if (currentEndpoint.path && currentEndpoint.method) {
      endpoints.push(currentEndpoint);
    }

    console.log(
      chalk.green(
        `Found ${endpoints.length} endpoints using alternative approach`
      )
    );

    // Add the extracted endpoints to the swagger object
    for (const endpoint of endpoints) {
      const path = endpoint.path.replace(/^\/api/, "");
      const method = endpoint.method.toLowerCase();

      if (!swagger.paths[path]) {
        swagger.paths[path] = {};
      }

      swagger.paths[path][method] = {
        summary: endpoint.summary || `${method.toUpperCase()} ${path}`,
        tags: endpoint.tag ? [endpoint.tag] : [],
        responses: {
          200: { description: "Success" },
          400: { description: "Bad Request" },
          401: { description: "Unauthorized" },
          404: { description: "Not Found" },
          500: { description: "Internal Server Error" },
        },
      };

      // Add security if it's likely to need it (most endpoints do)
      swagger.paths[path][method].security = [{ bearerAuth: [] }];
    }

    return;
  }

  console.log(chalk.green(`Found ${matches.length} path registrations`));

  // Process each match
  for (const matchStr of matches) {
    try {
      // Extract the content between the brackets - use a flexible approach instead of 's' flag
      // Split the match string to find all the content between the first { and the last }
      const openBraceIndex = matchStr.indexOf("{");
      const closeBraceIndex = matchStr.lastIndexOf("}");

      if (openBraceIndex === -1 || closeBraceIndex === -1) continue;

      const pathDetails = matchStr.substring(
        openBraceIndex + 1,
        closeBraceIndex
      );

      // Extract method
      const methodMatch = pathDetails.match(/method\s*:\s*["']([^"']+)["']/);
      const method = methodMatch ? methodMatch[1].toLowerCase() : null;

      // Extract path
      const pathMatch = pathDetails.match(/path\s*:\s*["']([^"']+)["']/);
      const path = pathMatch ? pathMatch[1].replace(/^\/api/, "") : null;

      // Extract summary (which includes the scope)
      const summaryMatch = pathDetails.match(/summary\s*:\s*["']([^"']+)["']/);
      const summary = summaryMatch ? summaryMatch[1] : null;

      // Extract tags
      const tagsMatch = pathDetails.match(/tags\s*:\s*\[\s*["']([^"']+)["']/);
      const tags = tagsMatch ? [tagsMatch[1]] : [];

      if (method && path) {
        // Ensure the path exists in swagger
        if (!swagger.paths[path]) {
          swagger.paths[path] = {};
        }

        // Add the method to the path
        swagger.paths[path][method] = {
          summary: summary,
          tags: tags,
          responses: {
            200: { description: "Success" },
            400: { description: "Bad Request" },
            401: { description: "Unauthorized" },
            404: { description: "Not Found" },
            500: { description: "Internal Server Error" },
          },
        };

        // If it has security
        if (pathDetails.includes("security")) {
          swagger.paths[path][method].security = [{ bearerAuth: [] }];
        }
      }
    } catch (error) {
      console.warn("Error processing path match:", error);
    }
  }
}

/**
 * Find a request body schema for a path
 * @param swagger The Swagger object
 * @param entity The entity name
 * @param method The HTTP method
 * @param path The path
 */
function findRequestBodySchema(
  swagger: any,
  entity: string,
  method: string,
  path: string
) {
  // Try to find a matching schema
  const entityName = entity.charAt(0).toUpperCase() + entity.slice(1);
  const schemaName = entityName + "Schema";

  // If we have this schema, use it
  if (swagger.components.schemas[schemaName]) {
    return {
      $ref: `#/components/schemas/${schemaName}`,
    };
  }

  // Try to find more specific schemas
  const pathParts = path.split("/").filter((p) => p);
  const lastPathPart = pathParts[pathParts.length - 1];

  // Method-specific schema patterns
  const methodSpecificSchemas = [
    `${method}${entityName}Schema`,
    `${method}${lastPathPart.charAt(0).toUpperCase() + lastPathPart.slice(1)}Schema`,
    `getAll${entityName}Schema`,
    `create${entityName}Schema`,
    `update${entityName}Schema`,
    `delete${entityName}Schema`,
  ];

  for (const schemaPattern of methodSpecificSchemas) {
    if (swagger.components.schemas[schemaPattern]) {
      return {
        $ref: `#/components/schemas/${schemaPattern}`,
      };
    }
  }

  // If it's a create operation
  if (method === "post" && !path.includes(":")) {
    return {
      type: "object",
      properties: {
        name: {
          type: "string",
        },
        description: {
          type: "string",
        },
      },
    };
  }

  // If it's an update operation
  if ((method === "put" || method === "patch") && path.includes(":")) {
    return {
      type: "object",
      properties: {
        name: {
          type: "string",
        },
        description: {
          type: "string",
        },
      },
    };
  }

  // Default empty schema
  return null;
}

/**
 * Extract query parameters from definition files
 * @param fileContent Content of the definition file
 * @param path API path
 * @param method HTTP method
 */
function extractQueryParameters(
  fileContent: string,
  path: string,
  method: string
): Array<{
  name: string;
  in: string;
  schema: { type: string; enum?: string[]; format?: string };
  description?: string;
  required: boolean;
}> {
  // Look for query parameters in the file content
  let queryParams: Array<{
    name: string;
    in: string;
    schema: { type: string; enum?: string[]; format?: string };
    description?: string;
    required: boolean;
  }> = [];

  // For GET methods, try to find z.object({ query: z.object({ ... }) })
  if (method.toLowerCase() === "get") {
    // Try to find a matching schema based on path and method
    const entityName = path.split("/").filter(Boolean)[0]; // First path segment

    // Common patterns for schema names
    const schemaPatterns = [
      `getAll${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
      `get${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
      `list${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
      `find${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
      `search${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
      `filter${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
      `${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
    ];

    // Try to find schema registration in the definition file for this entity
    let foundSchemaRef = null;
    for (const pattern of schemaPatterns) {
      // Look for registerSchema calls with these patterns
      const registerSchemaRegex = new RegExp(
        `registerSchema\\(\\s*(${pattern})\\s*,\\s*["']${pattern}["']\\s*\\)`,
        "i"
      );
      const registerMatch = fileContent.match(registerSchemaRegex);

      if (registerMatch) {
        foundSchemaRef = pattern;
        console.log(chalk.green(`✓ Found schema registration for ${pattern}`));
        break;
      }
    }

    // If we found a schema reference, look for the actual query parameters from imported schemas
    if (foundSchemaRef) {
      // Try two approaches:
      // 1. Look for the schema import in the definition file
      const importRegex = new RegExp(
        `import\\s+\\{\\s*.*?${foundSchemaRef}.*?\\}\\s+from\\s+["']([^"']+)["']`,
        "i"
      );
      const importMatch = fileContent.match(importRegex);

      if (importMatch) {
        console.log(
          chalk.green(`✓ Found import for ${foundSchemaRef}: ${importMatch[1]}`)
        );
      }

      // 2. Look for query schema pattern directly in the contents of this definition file
      const querySchemaPattern = new RegExp(
        `(const|let|var)\\s+${foundSchemaRef}\\s*=\\s*z\\.object\\(\\{\\s*query\\s*:\\s*z\\.object\\(\\{([^}]+)\\}\\)`,
        "s"
      );
      const queryMatch = fileContent.match(querySchemaPattern);

      if (queryMatch) {
        const queryParamStr = queryMatch[2];
        console.log(
          chalk.green(`✓ Found query parameters for ${foundSchemaRef}`)
        );

        // Extract individual parameter definitions
        const paramRegex =
          /([a-zA-Z0-9_]+)\s*:\s*z\.([a-zA-Z0-9_]+)(\(\))?(\([^)]*\))?(\.[a-zA-Z]+\(\))?/g;
        let paramMatch;

        while ((paramMatch = paramRegex.exec(queryParamStr)) !== null) {
          const paramName = paramMatch[1];
          let paramType = paramMatch[2];
          const isOptional = paramMatch[5]?.includes("optional");

          // Map Zod types to OpenAPI types
          const typeMap: Record<string, string> = {
            string: "string",
            number: "number",
            boolean: "boolean",
            enum: "string",
            date: "string",
            array: "array",
            object: "object",
            any: "string",
          };

          const openApiType = typeMap[paramType] || "string";

          // Add parameter to results
          queryParams.push({
            name: paramName,
            in: "query",
            schema: { type: openApiType },
            required: !isOptional,
          });
        }
      }
    }

    // If we didn't find specific parameters but the path has common list endpoints
    if (
      queryParams.length === 0 &&
      (path.endsWith("/") || path === `/${entityName}`)
    ) {
      // Add common pagination parameters
      queryParams = [
        {
          name: "page",
          in: "query",
          schema: { type: "string" },
          description: "Page number for pagination",
          required: false,
        },
        {
          name: "limit",
          in: "query",
          schema: { type: "string" },
          description: "Number of items per page",
          required: false,
        },
        {
          name: "filter",
          in: "query",
          schema: { type: "string" },
          description: "JSON filter criteria",
          required: false,
        },
        {
          name: "sort",
          in: "query",
          schema: { type: "string" },
          description: "Field to sort by",
          required: false,
        },
        {
          name: "order",
          in: "query",
          schema: { type: "string", enum: ["asc", "desc"] },
          description: "Sort order (ascending or descending)",
          required: false,
        },
      ];

      // For invoice-specific parameters
      if (entityName === "invoices") {
        queryParams.push({
          name: "user",
          in: "query",
          schema: { type: "string" },
          description: "Filter by user ID",
          required: false,
        });
        queryParams.push({
          name: "status",
          in: "query",
          schema: { type: "string", enum: ["PENDING", "PAID", "CANCELLED"] },
          description: "Filter by invoice status",
          required: false,
        });
      }
    }
  }

  return queryParams;
}

// Function to enhance Swagger paths with proper parameter references
async function enhanceSwaggerPaths() {
  console.log(chalk.blue("Enhancing Swagger paths with proper parameters..."));

  try {
    // Read the generated swagger file
    if (!fs.existsSync(outputFile)) {
      console.error(chalk.red(`Swagger file not found at ${outputFile}`));
      return;
    }

    const swaggerContent = fs.readFileSync(outputFile, "utf8");
    const swagger = yaml.parse(swaggerContent);

    // Count of fixed paths
    let fixedPaths = 0;
    let totalPaths = 0;

    // Make sure components schemas exists
    swagger.components = swagger.components || {};
    swagger.components.schemas = swagger.components.schemas || {};

    // Store file contents to avoid reading multiple times
    const fileContents: Record<string, string> = {};

    // Iterate through definition files to extract schemas
    for (const file of definitionFiles) {
      try {
        // Read the file content
        const filePath = path.join(definitionsDir, file);
        const fileContent = fs.readFileSync(filePath, "utf8");
        fileContents[file] = fileContent;

        // Extract entity name from file name
        const entityName = file.replace(/\.definition\.ts$/, "");

        // Extract schema definitions
        extractSchemasFromFile(fileContent, swagger, entityName);
      } catch (error) {
        console.error(`Error extracting schemas from ${file}:`, error);
      }
    }

    // Iterate through paths
    Object.entries(swagger.paths).forEach(([path, pathObj]: [string, any]) => {
      Object.entries(pathObj).forEach(([method, operation]: [string, any]) => {
        totalPaths++;

        // Extract entity from tags
        const entity = operation.tags?.[0];
        if (!entity) return;

        // Find the definition file for this entity
        const entityFile = definitionFiles.find(
          (file) =>
            file.toLowerCase() === `${entity.toLowerCase()}.definition.ts`
        );

        // Get file content for this entity
        const fileContent =
          entityFile && fileContents[entityFile]
            ? fileContents[entityFile]
            : null;

        // Check if we can enhance this path
        try {
          // For POST/PUT/PATCH methods, add request body if not present
          if (["post", "put", "patch"].includes(method)) {
            // Try to add a request body
            const bodySchema = findRequestBodySchema(
              swagger,
              entity,
              method,
              path
            );

            if (bodySchema) {
              // Add request body
              operation.requestBody = {
                content: {
                  "application/json": {
                    schema: bodySchema,
                  },
                },
                required: true,
              };
              fixedPaths++;
            }
          }

          // For paths with parameter patterns like :id, add path parameters
          const pathParams = path.match(/:([\w\d_-]+)/g);
          if (pathParams) {
            operation.parameters = operation.parameters || [];

            // Add each path parameter
            pathParams.forEach((param) => {
              const paramName = param.substring(1); // Remove the colon
              // Check if the parameter already exists
              const existingParam = operation.parameters.find(
                (p: any) => p.name === paramName && p.in === "path"
              );

              if (!existingParam) {
                operation.parameters.push({
                  name: paramName,
                  in: "path",
                  required: true,
                  schema: {
                    type: "string",
                  },
                });
              }
              fixedPaths++;
            });
          }

          // Add query parameters for GET and DELETE methods
          if (["get", "delete"].includes(method) && fileContent) {
            const queryParams = extractQueryParameters(
              fileContent,
              path,
              method
            );

            if (queryParams.length > 0) {
              operation.parameters = operation.parameters || [];

              // Add all query parameters
              queryParams.forEach((param) => {
                // Check if the parameter already exists
                const existingParam = operation.parameters.find(
                  (p: any) => p.name === param.name && p.in === "query"
                );

                if (!existingParam) {
                  operation.parameters.push(param);
                }
              });

              fixedPaths++;
            }
          }

          // Special handling for /invoices/ endpoint
          if (path === "/invoices/" && method === "get") {
            operation.parameters = operation.parameters || [];

            // Add common query parameters for getAllInvoicesSchema
            const invoiceQueryParams = [
              { name: "clientId", schema: { type: "string" } },
              {
                name: "status",
                schema: {
                  type: "string",
                  enum: ["paid", "unpaid", "overdue", "draft"],
                },
              },
              { name: "startDate", schema: { type: "string", format: "date" } },
              { name: "endDate", schema: { type: "string", format: "date" } },
              { name: "page", schema: { type: "number" } },
              { name: "limit", schema: { type: "number" } },
            ];

            invoiceQueryParams.forEach((param) => {
              // Check if the parameter already exists
              const existingParam = operation.parameters.find(
                (p: any) => p.name === param.name && p.in === "query"
              );

              if (!existingParam) {
                operation.parameters.push({
                  name: param.name,
                  in: "query",
                  schema: param.schema,
                  required: false,
                });
              }
            });

            fixedPaths++;
          }
        } catch (error) {
          console.warn(`Error enhancing path ${method} ${path}:`, error);
        }
      });
    });

    console.log(
      chalk.green(
        `✓ Enhanced ${fixedPaths} paths out of ${totalPaths} total paths`
      )
    );

    // Apply additional enhancements to find query parameters from registered schemas
    await addQueryParametersFromSchemas(swagger);

    // Add specific endpoint parameters
    addSpecificEndpointParameters(swagger);

    // Write back the updated swagger file
    fs.writeFileSync(outputFile, yaml.stringify(swagger), "utf8");
    console.log(
      chalk.green("✓ Enhanced Swagger documentation with proper parameters")
    );
    console.log(chalk.blue(`Output saved to: ${outputFile}`));
  } catch (error) {
    console.error("Error enhancing Swagger paths:", error);
  }
}

/**
 * Extract schemas from the definition file content
 * @param fileContent The content of the definition file
 * @param swagger The Swagger object to update
 * @param entityName The name of the entity
 */
function extractSchemasFromFile(
  fileContent: string,
  swagger: any,
  entityName: string
) {
  // Try to find schema imports in the file
  const schemaImportPattern =
    /import\s+\{\s*([^}]+)\s*\}\s+from\s+["']([^"']+)["']/g;
  let match;
  const importedSchemas: string[] = [];

  while ((match = schemaImportPattern.exec(fileContent)) !== null) {
    const imports = match[1].split(",").map((s) => s.trim());
    importedSchemas.push(...imports);
  }

  // Extract schema registrations
  const registerSchemaPattern =
    /registerSchema\(\s*([a-zA-Z0-9_]+)\s*,\s*["']([^"']+)["']\s*\)/g;
  const registeredSchemas: Record<string, string> = {};

  while ((match = registerSchemaPattern.exec(fileContent)) !== null) {
    const schemaVariable = match[1];
    const schemaName = match[2];
    registeredSchemas[schemaVariable] = schemaName;
  }

  // For query schemas, look for z.object({ query: ... }) patterns
  const querySchemaPattern =
    /const\s+([a-zA-Z0-9_]+)\s*=\s*z\.object\(\{\s*query\s*:\s*z\.object\(\{([^}]+)\}\)/g;

  while ((match = querySchemaPattern.exec(fileContent)) !== null) {
    const schemaName = match[1];
    const queryParams = match[2];

    // Extract query parameters
    const paramPattern =
      /([a-zA-Z0-9_]+)\s*:\s*z\.(string|number|boolean|enum)(\([^)]*\))?/g;
    const parameters: Record<string, any> = {};
    let paramMatch;

    while ((paramMatch = paramPattern.exec(queryParams)) !== null) {
      const paramName = paramMatch[1];
      const paramType = paramMatch[2];

      parameters[paramName] = {
        type: paramType === "enum" ? "string" : paramType,
      };

      // Handle enums
      if (paramType === "enum") {
        const enumMatch = queryParams.match(
          new RegExp(`${paramName}\\s*:\\s*z\\.enum\\(\\[([^\\]]+)\\]\\)`)
        );
        if (enumMatch) {
          const enumValues = enumMatch[1]
            .split(",")
            .map((v) => v.trim().replace(/['"]/g, ""));
          parameters[paramName].enum = enumValues;
        }
      }
    }

    // Register this schema
    const schemaFullName = schemaName + "_query";
    swagger.components.schemas[schemaFullName] = {
      type: "object",
      properties: parameters,
    };

    console.log(chalk.green(`✓ Extracted query schema: ${schemaFullName}`));
  }

  // Extract body schemas
  const bodySchemaPattern =
    /const\s+([a-zA-Z0-9_]+)\s*=\s*z\.object\(\{\s*body\s*:\s*z\.object\(\{([^}]+)\}\)/g;

  while ((match = bodySchemaPattern.exec(fileContent)) !== null) {
    const schemaName = match[1];
    const bodyParams = match[2];

    // Extract body parameters
    const paramPattern =
      /([a-zA-Z0-9_]+)\s*:\s*z\.(string|number|boolean|enum|object)(\([^)]*\))?/g;
    const parameters: Record<string, any> = {};
    let paramMatch;

    while ((paramMatch = paramPattern.exec(bodyParams)) !== null) {
      const paramName = paramMatch[1];
      const paramType = paramMatch[2];

      parameters[paramName] = {
        type:
          paramType === "enum"
            ? "string"
            : paramType === "object"
              ? "object"
              : paramType,
      };

      // Handle enums
      if (paramType === "enum") {
        const enumMatch = bodyParams.match(
          new RegExp(`${paramName}\\s*:\\s*z\\.enum\\(\\[([^\\]]+)\\]\\)`)
        );
        if (enumMatch) {
          const enumValues = enumMatch[1]
            .split(",")
            .map((v) => v.trim().replace(/['"]/g, ""));
          parameters[paramName].enum = enumValues;
        }
      }
    }

    // Register this schema
    const schemaFullName = schemaName + "_body";
    swagger.components.schemas[schemaFullName] = {
      type: "object",
      properties: parameters,
    };

    console.log(chalk.green(`✓ Extracted body schema: ${schemaFullName}`));
  }

  // Extract param schemas
  const paramSchemaPattern =
    /const\s+([a-zA-Z0-9_]+)\s*=\s*z\.object\(\{\s*params\s*:\s*z\.object\(\{([^}]+)\}\)/g;

  while ((match = paramSchemaPattern.exec(fileContent)) !== null) {
    const schemaName = match[1];
    const pathParams = match[2];

    // Extract path parameters
    const paramPattern =
      /([a-zA-Z0-9_]+)\s*:\s*z\.(string|number|boolean)(\([^)]*\))?/g;
    const parameters: Record<string, any> = {};
    let paramMatch;

    while ((paramMatch = paramPattern.exec(pathParams)) !== null) {
      const paramName = paramMatch[1];
      const paramType = paramMatch[2];

      parameters[paramName] = {
        type: paramType,
      };
    }

    // Register this schema
    const schemaFullName = schemaName + "_params";
    swagger.components.schemas[schemaFullName] = {
      type: "object",
      properties: parameters,
    };

    console.log(chalk.green(`✓ Extracted params schema: ${schemaFullName}`));
  }

  // If we didn't find any schemas, create a placeholder one
  if (Object.keys(swagger.components.schemas).length === 0) {
    const schemaName =
      entityName.charAt(0).toUpperCase() + entityName.slice(1) + "Schema";

    // Add a basic schema
    swagger.components.schemas[schemaName] = {
      type: "object",
      properties: {
        id: {
          type: "string",
        },
        // Add more common properties
        name: {
          type: "string",
        },
        description: {
          type: "string",
        },
        createdAt: {
          type: "string",
          format: "date-time",
        },
        updatedAt: {
          type: "string",
          format: "date-time",
        },
      },
    };
  }
}

// Additional approach - scan for schemas in components and map them to paths
async function addQueryParametersFromSchemas(swagger: any) {
  console.log(chalk.blue("Adding query parameters from registered schemas..."));

  const componentsSchemas = swagger.components?.schemas || {};
  let enhancedPaths = 0;

  // Look for schema names ending with _query
  Object.keys(componentsSchemas).forEach((schemaName) => {
    if (schemaName.endsWith("_query")) {
      const baseSchemaName = schemaName.replace("_query", "");

      // Try to find paths using this schema pattern
      Object.entries(swagger.paths).forEach(
        ([path, pathObj]: [string, any]) => {
          Object.entries(pathObj).forEach(
            ([method, operation]: [string, any]) => {
              // Only modify GET operations
              if (method.toLowerCase() !== "get") return;

              // Check if this path might use this schema
              const entityName = path.split("/").filter(Boolean)[0]; // First path segment
              const potentialSchemaNames = [
                `getAll${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
                `get${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
                `list${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
                `find${entityName.charAt(0).toUpperCase() + entityName.slice(1)}Schema`,
              ];

              if (potentialSchemaNames.includes(baseSchemaName)) {
                // This operation might use this query schema
                const schema = componentsSchemas[schemaName];
                const properties = schema.properties || {};

                // Add query parameters for each property in the schema
                operation.parameters = operation.parameters || [];

                Object.entries(properties).forEach(
                  ([propName, propSchema]: [string, any]) => {
                    // Check if this parameter is already defined
                    const existingParam = operation.parameters.find(
                      (p: any) => p.name === propName && p.in === "query"
                    );

                    if (!existingParam) {
                      operation.parameters.push({
                        name: propName,
                        in: "query",
                        schema: propSchema,
                        required: schema.required?.includes(propName) || false,
                      });

                      enhancedPaths++;
                    }
                  }
                );
              }
            }
          );
        }
      );
    }
  });

  console.log(
    chalk.green(
      `✓ Enhanced ${enhancedPaths} paths with query parameters from schemas`
    )
  );
}

// Special handling for specific endpoints to ensure correct query parameters
function addSpecificEndpointParameters(swagger: any) {
  console.log(chalk.blue("Adding specific endpoint parameters..."));

  // Define custom parameters for specific entity endpoints
  const entityParams: Record<
    string,
    Array<{
      name: string;
      in: string;
      schema: { type: string; enum?: string[]; format?: string };
      description?: string;
      required: boolean;
    }>
  > = {
    // Invoice parameters
    invoices: [
      {
        name: "page",
        in: "query",
        schema: { type: "string" },
        description: "Page number for pagination",
        required: false,
      },
      {
        name: "limit",
        in: "query",
        schema: { type: "string" },
        description: "Number of items per page",
        required: false,
      },
      {
        name: "user",
        in: "query",
        schema: { type: "string" },
        description: "Filter by user ID",
        required: false,
      },
      {
        name: "filter",
        in: "query",
        schema: { type: "string" },
        description: "JSON filter criteria",
        required: false,
      },
      {
        name: "clientId",
        in: "query",
        schema: { type: "string" },
        description: "Filter by client ID",
        required: false,
      },
      {
        name: "status",
        in: "query",
        schema: { type: "string", enum: ["PENDING", "PAID", "CANCELLED"] },
        description: "Filter by invoice status",
        required: false,
      },
      {
        name: "sort",
        in: "query",
        schema: { type: "string" },
        description: "Field to sort by",
        required: false,
      },
      {
        name: "order",
        in: "query",
        schema: { type: "string", enum: ["asc", "desc"] },
        description: "Sort order",
        required: false,
      },
      {
        name: "startDate",
        in: "query",
        schema: { type: "string", format: "date" },
        description: "Start date for filtering",
        required: false,
      },
      {
        name: "endDate",
        in: "query",
        schema: { type: "string", format: "date" },
        description: "End date for filtering",
        required: false,
      },
    ],

    // Users parameters
    users: [
      {
        name: "page",
        in: "query",
        schema: { type: "string" },
        description: "Page number for pagination",
        required: false,
      },
      {
        name: "limit",
        in: "query",
        schema: { type: "string" },
        description: "Number of items per page",
        required: false,
      },
      {
        name: "filter",
        in: "query",
        schema: { type: "string" },
        description: "JSON filter criteria",
        required: false,
      },
      {
        name: "sort",
        in: "query",
        schema: { type: "string" },
        description: "Field to sort by",
        required: false,
      },
      {
        name: "order",
        in: "query",
        schema: { type: "string", enum: ["asc", "desc"] },
        description: "Sort order",
        required: false,
      },
    ],

    // Products parameters
    products: [
      {
        name: "page",
        in: "query",
        schema: { type: "string" },
        description: "Page number for pagination",
        required: false,
      },
      {
        name: "limit",
        in: "query",
        schema: { type: "string" },
        description: "Number of items per page",
        required: false,
      },
      {
        name: "filter",
        in: "query",
        schema: { type: "string" },
        description: "JSON filter criteria",
        required: false,
      },
      {
        name: "category",
        in: "query",
        schema: { type: "string" },
        description: "Filter by product category",
        required: false,
      },
      {
        name: "sort",
        in: "query",
        schema: { type: "string" },
        description: "Field to sort by",
        required: false,
      },
      {
        name: "order",
        in: "query",
        schema: { type: "string", enum: ["asc", "desc"] },
        description: "Sort order",
        required: false,
      },
    ],

    // Add more entities with their parameters as needed
  };

  // Define parameter type
  type QueryParameter = {
    name: string;
    in: string;
    schema: { type: string; enum?: string[]; format?: string };
    description?: string;
    required: boolean;
  };

  // Common parameters for list endpoints (GET with trailing slash)
  const commonListParams: QueryParameter[] = [
    {
      name: "page",
      in: "query",
      schema: { type: "string" },
      description: "Page number for pagination",
      required: false,
    },
    {
      name: "limit",
      in: "query",
      schema: { type: "string" },
      description: "Number of items per page",
      required: false,
    },
    {
      name: "filter",
      in: "query",
      schema: { type: "string" },
      description: "JSON filter criteria",
      required: false,
    },
    {
      name: "sort",
      in: "query",
      schema: { type: "string" },
      description: "Field to sort by",
      required: false,
    },
    {
      name: "order",
      in: "query",
      schema: { type: "string", enum: ["asc", "desc"] },
      description: "Sort order",
      required: false,
    },
  ];

  // Add entity-specific parameters to endpoints
  let enhancedCount = 0;
  let entitiesEnhanced = new Set<string>();
  let paramsAddedCount = 0;
  Object.entries(swagger.paths).forEach(([path, pathObj]: [string, any]) => {
    if (!pathObj || typeof pathObj !== "object") return;

    Object.entries(pathObj).forEach(([method, operation]: [string, any]) => {
      if (method.toLowerCase() !== "get") return;
      if (!operation || typeof operation !== "object") return;

      // Extract entity from path or tags
      let entity = "";
      if (operation.tags && operation.tags.length > 0) {
        entity = operation.tags[0].toLowerCase();
      } else {
        const pathParts = path.split("/").filter(Boolean);
        if (pathParts.length > 0) {
          entity = pathParts[0].toLowerCase();
        }
      }

      if (!entity) return;

      // Initialize parameters array if not exists
      operation.parameters = operation.parameters || [];

      // Determine which parameters to add
      let paramsToAdd: QueryParameter[] = [];

      // Check if this is a list endpoint (ends with / or /:)
      const isListEndpoint = path.endsWith("/") || path.endsWith("/:");

      if (entityParams[entity] && isListEndpoint) {
        // Use entity-specific parameters for list endpoints
        paramsToAdd = entityParams[entity];
      } else if (isListEndpoint) {
        // Use common parameters for other list endpoints
        paramsToAdd = commonListParams;
      }

      // Add parameters
      if (paramsToAdd.length > 0) {
        let paramsAdded = 0;
        for (const param of paramsToAdd) {
          // Check if parameter already exists
          const existingParam = operation.parameters.find(
            (p: any) => p.name === param.name && p.in === param.in
          );

          if (!existingParam) {
            operation.parameters.push(param);
            paramsAdded++;
            paramsAddedCount++;
          }
        }

        if (paramsAdded > 0) {
          enhancedCount++;
          entitiesEnhanced.add(entity);
          console.log(
            chalk.green(
              `✓ Enhanced ${path} ${method.toUpperCase()} with query parameters`
            )
          );
        }
      }
    });
  });

  console.log(
    chalk.green(
      `✓ Enhanced ${enhancedCount} endpoints with a total of ${paramsAddedCount} query parameters`
    )
  );
}
