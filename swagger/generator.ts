import fs from "fs";
import path from "path";
import yaml from "yaml";
import { Project, ts, FunctionDeclaration } from "ts-morph";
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

const project = new Project({
  tsConfigFilePath: path.join(__dirname, "../backend/tsconfig.json"),
});

const analyzeRoutes = async (filePath: string) => {
  const sourceFile = project.getSourceFileOrThrow(filePath);

  const routes: { method: string; route: string; handler: string }[] = [];

  sourceFile.forEachDescendant((node) => {
    if (
      node.isKind(ts.SyntaxKind.CallExpression) &&
      node.getText().includes("use")
    ) {
      // router.use("/cms", cmsRoutes);
      // router.use(blueprintRoutes);
      for (const argument of node.getArguments()) {
        if (argument.isKind(ts.SyntaxKind.Identifier)) {
          console.log(argument.getDefinitions()[0].compilerObject.fileName);
        }
      }
    }
  });

  return routes;
};

(async () => {
  const routes = await analyzeRoutes(
    path.join(__dirname, "../backend/api/routes/index.ts")
  );

  // schemas.forEach((schema) => {
  //   console.log(schema);
  // });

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
