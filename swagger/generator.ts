import fs from "fs";
import path from "path";
import yaml from "yaml";
import {
  OpenApiGeneratorV3,
  OpenAPIRegistry,
} from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

extendZodWithOpenApi(z);

export const registry = new OpenAPIRegistry();

export const bearerAuth = registry.registerComponent(
  "securitySchemes",
  "bearerAuth",
  {
    type: "http",
    scheme: "bearer",
    bearerFormat: "JWT",
  }
);

const importAllSchemas = async () => {
  // console.log("path", path.join(process.cwd(), "definitions"));
  const folderPath = path.join(process.cwd(), "definitions");
  fs.readdirSync(folderPath).forEach(async (filename) => {
    if (filename.endsWith(".ts") && filename != path.basename(__filename)) {
      await import(path.join(folderPath, filename));
    }
  });
};

(async () => {
  await importAllSchemas();

  const generator = new OpenApiGeneratorV3(registry.definitions);
  const docs = generator.generateDocument({
    openapi: "3.0.0",
    info: {
      version: process.env.SWAGGER_VERSION ?? "0.0.1",
      title: process.env.SWAGGER_TITLE ?? "Blueprint API",
      description:
        process.env.SWAGGER_DESCRIPTION ?? "API for Blueprint Application",
    },
    servers: [
      {
        url: `${process.env.SWAGGER_SERVICE_HOST ?? ""}/api/`,
      },
    ],
  });

  const fileContent = yaml.stringify(docs);

  fs.writeFileSync(`${__dirname}/swagger.yml`, fileContent, {
    encoding: "utf-8",
  });
})();
