import express from "express";
import path from "path";
import fs from "fs";
import yaml from "yaml";
import * as swaggerUi from "swagger-ui-express";
import logger from "@blueprint/shared/utils/logging/logger";

// Create a router for Swagger UI
const swaggerRouter = express.Router();

/**
 * Initializes Swagger UI with the OpenAPI documentation
 * Attempts to generate documentation if it doesn't exist
 */
export const initSwaggerUI = async (): Promise<express.Router> => {
  try {
    // Path to the OpenAPI documentation YAML file
    const openApiDocsPath = path.join(
      __dirname,
      "../../../",
      "swagger",
      "output",
      "openapi-docs.yml"
    );

    // Check if the file exists
    if (!fs.existsSync(openApiDocsPath)) {
      logger.info(
        "OpenAPI documentation file not found, attempting to generate it..."
      );
      try {
        // Use require instead of dynamic import to avoid TypeScript compile-time path checking
        let openApiGeneratorPath;

        // Try different possible paths for the openApiGenerator
        const possiblePaths = [
          path.join(__dirname, "../../../swagger/openApiGenerator"),
          path.join(__dirname, "../../../../swagger/openApiGenerator"),
          path.join(process.cwd(), "swagger/openApiGenerator"),
          path.join(process.cwd(), "../swagger/openApiGenerator"),
        ];

        let generateOpenApiDocs;
        for (const tryPath of possiblePaths) {
          try {
            const openApiModule = await import(tryPath);
            generateOpenApiDocs = openApiModule.default || openApiModule;
            logger.info(`Found OpenAPI generator at: ${tryPath}`);
            break;
          } catch (pathError) {
            // Continue to next path
            continue;
          }
        }

        if (!generateOpenApiDocs) {
          throw new Error("Could not locate OpenAPI generator module");
        }

        await generateOpenApiDocs();
        logger.info("Successfully generated OpenAPI documentation");
      } catch (genError) {
        logger.error(`Error generating OpenAPI documentation: ${genError}`);
        logger.error(
          "Swagger UI will not be available. Please check the openApiGenerator module."
        );
        // Return empty router if we can't generate the docs
        return swaggerRouter;
      }
    }

    // Check again if file exists after generation attempt
    if (fs.existsSync(openApiDocsPath)) {
      try {
        // Parse the YAML file
        const openApiFile = fs.readFileSync(openApiDocsPath, "utf8");
        const openApiDocument = yaml.parse(openApiFile);

        // Configure Swagger UI options
        const swaggerOptions: swaggerUi.SwaggerUiOptions = {
          swaggerOptions: {
            persistAuthorization: true,
          },
          customCss: ".swagger-ui .topbar { display: none }",
          customSiteTitle: "Blueprint API Documentation",
        };

        // Set up Swagger UI routes
        // Use type assertions to handle the type incompatibility
        const setup = swaggerUi.setup(openApiDocument, swaggerOptions);
        swaggerRouter.use(swaggerUi.serve as any);
        swaggerRouter.get("/", setup as any);

        logger.info("Swagger UI initialized successfully");
      } catch (parseError) {
        logger.error(`Error parsing OpenAPI document: ${parseError}`);
      }
    } else {
      logger.error(
        `OpenAPI documentation file not found at ${openApiDocsPath}`
      );
    }
  } catch (error) {
    logger.error(`Error setting up Swagger UI: ${error}`);
  }

  return swaggerRouter;
};

// Export the router
export default swaggerRouter;
