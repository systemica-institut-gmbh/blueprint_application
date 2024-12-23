import fs from "fs";
import path from "path";
import yaml from "yaml";
import {
  Project,
  ts,
  FunctionDeclaration,
  CallExpression,
  Identifier,
  Node,
} from "ts-morph";
import {
  OpenApiGeneratorV3,
  OpenAPIRegistry,
} from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

// Extend Zod for OpenAPI
extendZodWithOpenApi(z);

// Initialize OpenAPI Registry
const registry = new OpenAPIRegistry();
export const bearerAuth = registry.registerComponent(
  "securitySchemes",
  "bearerAuth",
  {
    type: "http",
    scheme: "bearer",
    bearerFormat: "JWT",
  }
);

// Initialize ts-morph Project
const project = new Project({
  tsConfigFilePath: path.join(__dirname, "../backend/tsconfig.json"),
});

type Route = {
  method: string;
  route: string;
  handler: string;
  schemaFilePath: string;
  schemaImportName: string;
};

const routes: Route[] = [];
// Analyze routes for middleware and controllers
const analyzeRoutes = (routePrefix: string, filePath: string) => {
  const sourceFile = project.getSourceFileOrThrow(filePath);

  sourceFile.forEachDescendant((node) => {
    if (node.isKind(ts.SyntaxKind.CallExpression)) {
      const callExpression = node.asKindOrThrow(
        ts.SyntaxKind.CallExpression
      ) as CallExpression;

      if (callExpression.getText().includes("use")) {
        handleUseExpression(callExpression, routePrefix);
      } else if (callExpression.getText().includes("router.")) {
        const routeDetails = analyzeRouterCall(callExpression, routePrefix);
        if (routeDetails) routes.push(routeDetails);
      }
    }
  });

  return routes;
};

// Handle `router.use` calls
const handleUseExpression = (
  callExpression: CallExpression,
  routePrefix: string
) => {
  let subRoute = "";
  callExpression.getArguments().forEach((arg) => {
    if (arg.isKind(ts.SyntaxKind.StringLiteral)) {
      subRoute = arg.getText().replace(/^['"]|['"]$/g, "");
      // console.log(`Middleware registered at: ${routePrefix}${subRoute}`);
    } else if (arg.isKind(ts.SyntaxKind.Identifier)) {
      const definition = arg.getDefinitions()[0];
      // console.log(definition);
      const fileName = definition?.compilerObject?.fileName;

      if (fileName) {
        if (fileName.includes("Controller")) {
          analyzeController(arg);
        } else {
          analyzeRoutes(`${routePrefix}${subRoute}`, fileName);
        }
      }
    }
  });
};

// Analyze router method calls (e.g., `router.get`, `router.post`)
const analyzeRouterCall = (
  callExpression: CallExpression,
  routePrefix: string
): Route | null => {
  let method = "";
  let endpoint = "";
  let handler = "";
  let schemaFile = { schemaFilePath: "", schemaFileName: "" };

  const firstChild = callExpression.getFirstChild();
  if (firstChild) {
    if (firstChild.getText().includes("post")) method = "POST";
    else if (firstChild.getText().includes("get")) method = "GET";
    else if (firstChild.getText().includes("put")) method = "PUT";
    else if (firstChild.getText().includes("patch")) method = "PATCH";
    else if (firstChild.getText().includes("delete")) method = "DELETE";
  }

  callExpression.getArguments().forEach((arg) => {
    if (arg.isKind(ts.SyntaxKind.StringLiteral)) {
      endpoint = arg.getText().replace(/^['"]|['"]$/g, "");
    } else if (arg.isKind(ts.SyntaxKind.Identifier)) {
      handler = arg.getText();
      const handlerDefinition =
        arg.getDefinitions()[0]?.compilerObject?.fileName;

      if (handlerDefinition?.includes("Controller")) {
        schemaFile = analyzeController(arg);
      }
    }
  });

  if (method && endpoint && handler && schemaFile) {
    const { schemaFilePath, schemaFileName } = schemaFile;
    console.log({
      method,
      route: `${routePrefix}${endpoint}`,
      handler,
      schemaFilePath,
      schemaFileName,
    });
    return {
      method,
      route: `${routePrefix}${endpoint}`,
      handler,
      schemaFilePath,
      schemaImportName: schemaFileName,
    };
  }

  return null;
};

// Analyze individual controller files
const analyzeController = (
  identifier: Identifier
): { schemaFilePath: string; schemaFileName: string } => {
  let schemaFile = { schemaFilePath: "", schemaFileName: "" };
  identifier.getDefinitionNodes().forEach((node) => {
    node.forEachDescendant((node) => {
      if (
        node.isKind(ts.SyntaxKind.CallExpression) &&
        node.getText().includes("Validation")
      ) {
        const validationFn = node.getText().split("(")[0];
        // console.log(`Validation function detected: ${validationFn}`);
        const schemaName = `${validationFn.split("Validation")[0]}Schema`;
        const importDeclaration = node
          .getFirstAncestorByKind(ts.SyntaxKind.SourceFile)
          ?.getImportDeclarations()
          .find((imp) => imp.getText().includes("Validation"));

        if (importDeclaration) {
          // Resolve the file path of the imported module
          const validationFile = importDeclaration
            .getModuleSpecifierSourceFile()
            ?.getFilePath();

          if (validationFile) {
            // console.log(`Validation file path: ${validationFile}`);
            // Analyze the validation file (pass to another function if needed)
            schemaFile = analyzeValidationFile(validationFile, schemaName) || {
              schemaFilePath: "",
              schemaFileName: "",
            };
          }
        }
      }
    });
  });
  const { schemaFilePath, schemaFileName } = schemaFile;
  return { schemaFilePath, schemaFileName };
};

// Analyze validation files
const analyzeValidationFile = (
  filePath: string,
  schemaFileName: string
): { schemaFilePath: string; schemaFileName: string } => {
  const validationFile = project.getSourceFileOrThrow(filePath);
  // console.log(`Analyzing validation file: ${filePath}`);

  let schemaFilePath = "";

  validationFile.forEachDescendant((node) => {
    if (
      node.isKind(ts.SyntaxKind.CallExpression) &&
      node.getText().includes(schemaFileName)
    ) {
      // console.log(
      //   `Validation schema found: ${node.getText().split(".safeParse")[0]}`
      // );
      const importDeclaration = node
        .getFirstAncestorByKind(ts.SyntaxKind.SourceFile)
        ?.getImportDeclarations()
        .find((imp) => imp.getText().includes("Schema"));

      if (importDeclaration) {
        // Resolve the file path of the imported module
        schemaFilePath =
          importDeclaration.getModuleSpecifierSourceFile()?.getFilePath() || "";
      }
    }
  });

  return { schemaFilePath, schemaFileName };
};

// Generate OpenAPI documentation
const generateOpenApiDocs = () => {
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

  const yamlContent = yaml.stringify(docs);
  const outputPath = path.join(__dirname, "swagger.yml");

  fs.writeFileSync(outputPath, yamlContent, { encoding: "utf-8" });
  console.log(`Swagger documentation generated at: ${outputPath}`);
};

type GroupedRoutes = Record<string, Route[]>;

function groupRoutesByEntity(routes: Route[]): GroupedRoutes {
  return routes.reduce(
    (
      acc: GroupedRoutes,
      { method, route, handler, schemaFilePath, schemaImportName }: Route
    ) => {
      const entity = route.split("/")[2]; // Extract the entity part of the route
      const entityKey = entity.charAt(0).toUpperCase() + entity.slice(1); // Convert to PascalCase

      if (!acc[entityKey]) {
        acc[entityKey] = [];
      }

      acc[entityKey].push({
        method,
        route,
        handler,
        schemaFilePath,
        schemaImportName,
      });
      return acc;
    },
    {}
  );
}

const generateEntityDefinitions = (
  entityName: string,
  routes: {
    method: string;
    route: string;
    handler: string;
    schemaFilePath: string;
    schemaImportName: string;
  }[]
) => {
  const definitionsDir = path.join(__dirname, "definitions");
  const entityDefinitionFile = path.join(
    definitionsDir,
    `${entityName.toLowerCase()}.definition.ts`
  );

  let content = `
import { z } from 'zod';
import { registry, bearerAuth } from '../generator';\n`;

  routes.forEach((route) => {
    let importPath = path
      .relative(definitionsDir, route.schemaFilePath)
      .replace(/\.ts$/, "");

    // replace blueprint path with @blueprint alias
    if (importPath.includes("blueprint")) {
      importPath = importPath.replace(/^.*blueprint/, "@blueprint");
    }

    content += `import { ${route.schemaImportName} } from '${importPath}';\n`;
  });

  routes.forEach((route) => {
    content += `
    registry.registerPath({
      method: "${route.method.toLowerCase()}",
      path: "${route.route}",
      summary: "[${route.method.toUpperCase()}] ${route.route}",
      security: [{ [bearerAuth.name]: [] }],
      tags: ["${entityName.toUpperCase()}"],
      request: {
        body: {
          content: {
            "application/json": { schema: ${route.schemaImportName} },
          },
        },
      },
      responses: {
        200: {
          description: "Successful.",
        },
      },
    });
    `;
  });

  // const content = `
  // import { z } from 'zod';
  // import { registry } from '../registry';
  // ${routes.map((route) => `import { ${route.schemaImportName} } from '${path.relative(definitionsDir, route.schemaFilePath).replace(/\.ts$/, "")}';`).join("\n")}

  // ${routes
  //   .map(
  //     (route) => `
  // registry.registerPath({
  //   method: '${route.method.toLowerCase()}',
  //   path: '${route.route}',
  //   request: {
  //     body: {
  //       content: {
  //         'application/json': {
  //           schema: ${route.schemaImportName}.openapi(),
  //         },
  //       },
  //     },
  //   },
  //   responses: {
  //     200: {
  //       description: 'Successful response',
  //       content: {
  //         'application/json': {
  //           schema: z.object({
  //             // Define your response schema here
  //           }).openapi(),
  //         },
  //       },
  //     },
  //   },
  // });
  // `
  //   )
  //   .join("\n")}
  // `;

  fs.writeFileSync(entityDefinitionFile, content, { encoding: "utf-8" });
  console.log(
    `Generated definitions for ${entityName} at ${entityDefinitionFile}`
  );
};

// Main execution
(async () => {
  const routeFilePath = path.join(__dirname, "../backend/api/routes/index.ts");
  const routes = analyzeRoutes("/api", routeFilePath);
  console.log(routes.length);
  const groupedRoutes = groupRoutesByEntity(routes);
  console.log(groupedRoutes);
  for (const entity in groupedRoutes) {
    const entityRoutes = groupedRoutes[entity][0].schemaFilePath;
    console.log(entityRoutes);
    generateEntityDefinitions(entity, groupedRoutes[entity]);
  }
  //   generateOpenApiDocs();
})();
