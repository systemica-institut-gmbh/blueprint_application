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
  const fileContent = yaml.stringify(docs);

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
