import { select, input, checkbox } from "@inquirer/prompts";
import {
  generateEntityDefinitions,
  analyzeRoutes,
  groupRoutesByEntity,
  createProject,
  Route,
} from "@blueprint/shared/utils/swagger";
import * as fs from "fs";
import * as path from "path";
import chalk from "chalk";

const definitionsDirMap: {
  [key: string]: string;
} = {
  UNSPECIFIED: path.join(process.cwd(), "definitions"),
  BLUEPRINT_BACKEND: path.join(
    process.cwd(),
    "..",
    "blueprint",
    "backend",
    "definitions"
  ),
  BLUEPRINT_TASKS: path.join(
    process.cwd(),
    "..",
    "blueprint",
    "tasks",
    "definitions"
  ),
  APPLICATION_BACKEND: path.join(process.cwd(), "..", "backend", "definitions"),
  APPLICATION_TASKS: path.join(process.cwd(), "..", "tasks", "definitions"),
};

const generateSwaggerDocumentation = async () => {
  await import("./generator");
};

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

  await createProject(path.join("..", "backend/tsconfig.json"));
  const routes = analyzeRoutes(
    "/api",
    path.join("..", "backend/api/routes/index.ts")
  );
  const groupedRoutes = groupRoutesByEntity(routes);

  const routesByScope: {
    [key: string]: {
      [key: string]: { routes: Route[]; definitionsDir: string };
    };
  } = {
    UNSPECIFIED: {},
    BLUEPRINT_BACKEND: {},
    BLUEPRINT_TASKS: {},
    APPLICATION_BACKEND: {},
    APPLICATION_TASKS: {},
  };

  for (const entity in groupedRoutes) {
    const entityRoutes = groupedRoutes[entity];

    for (let i = 0; i < entityRoutes.length; i++) {
      if (!entityRoutes[i].schemaFilePath) {
        console.log(
          chalk.bgRedBright("No schema file path for route"),
          entityRoutes[i]
        );
        if (!routesByScope["UNSPECIFIED"][entity]) {
          routesByScope["UNSPECIFIED"][entity] = {
            routes: [routes[i]],
            definitionsDir: definitionsDirMap["UNSPECIFIED"],
          };
        } else {
          routesByScope["UNSPECIFIED"][entity].routes.push(routes[i]);
        }
        continue;
      }

      if (
        entityRoutes[i].schemaFilePath.includes("blueprint/backend/api/schemas")
      ) {
        if (!routesByScope["BLUEPRINT_BACKEND"][entity]) {
          routesByScope["BLUEPRINT_BACKEND"][entity] = {
            routes: [routes[i]],
            definitionsDir: definitionsDirMap["BLUEPRINT_BACKEND"],
          };
        } else {
          routesByScope["BLUEPRINT_BACKEND"][entity].routes.push(routes[i]);
        }
      } else if (
        entityRoutes[i].schemaFilePath.includes("blueprint/tasks/api/schemas")
      ) {
        if (!routesByScope["BLUEPRINT_TASKS"][entity]) {
          routesByScope["BLUEPRINT_TASKS"][entity] = {
            routes: [routes[i]],
            definitionsDir: definitionsDirMap["BLUEPRINT_TASKS"],
          };
        } else {
          routesByScope["BLUEPRINT_TASKS"][entity].routes.push(routes[i]);
        }
      } else if (
        entityRoutes[i].schemaFilePath.includes("backend/api/schemas")
      ) {
        if (!routesByScope["APPLICATION_BACKEND"][entity]) {
          routesByScope["APPLICATION_BACKEND"][entity] = {
            routes: [routes[i]],
            definitionsDir: definitionsDirMap["APPLICATION_BACKEND"],
          };
        } else {
          routesByScope["APPLICATION_BACKEND"][entity].routes.push(routes[i]);
        }
      } else if (entityRoutes[i].schemaFilePath.includes("tasks/api/schemas")) {
        if (!routesByScope["APPLICATION_TASKS"][entity]) {
          routesByScope["APPLICATION_TASKS"][entity] = {
            routes: [routes[i]],
            definitionsDir: definitionsDirMap["APPLICATION_TASKS"],
          };
        } else {
          routesByScope["APPLICATION_TASKS"][entity].routes.push(routes[i]);
        }
      }
    }
  }

  for (const scope in routesByScope) {
    for (const entity in routesByScope[scope]) {
      const entityRoutes = routesByScope[scope][entity];

      const definitionFilePath = path.join(
        entityRoutes.definitionsDir,
        `${entity.toLowerCase()}.definition.ts`
      );

      // Check if definition file already exists
      // If it does, ask user if they want to overwrite or skip
      if (fs.existsSync(definitionFilePath)) {
        if (shouldSkipDefinitionIfExists) {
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
          continue;
        }
      }

      const generateDefinition = async () => {
        await generateEntityDefinitions(
          scope,
          entity,
          groupedRoutes[entity],
          entityRoutes.definitionsDir,
          definitionFilePath
        );
      };

      if (generateWithoutAsking) {
        await generateDefinition();
      } else {
        const shouldGenerate = await select({
          choices: [
            { name: "Generate", value: "generate" },
            { name: "Skip", value: "skip" },
          ],
          message: `Generate definition for ${entity}?`,
        });

        if (shouldGenerate === "generate") {
          await generateDefinition();
        }
      }
    }
  }
};

// Delete all definitions, delete all files in /swagger/definitions
const deleteAllDefinitions = async () => {
  console.log("Deleting all definitions");

  for (const dir in definitionsDirMap) {
    if (!fs.existsSync(definitionsDirMap[dir])) {
      console.log(`Definitions folder for ${dir} does not exist`);
      continue;
    }
    fs.rmSync(definitionsDirMap[dir], {
      recursive: true,
    });
  }
};

const main = async () => {
  const selectedOperation = await select({
    message: "Select operation:",
    choices: [
      {
        name: "Generate Swagger Documentation",
        value: "generate_swagger_documentation",
        description:
          "Generate Swagger documentation, from /swagger/definitions to /swagger/output/swagger.yml",
      },
      {
        name: "Scan Routes & Generate Definitions",
        value: "routes_generate_definitions",
        description: "Scan all routes and generate definitions",
      },
      {
        name: "Delete all Definitions",
        value: "delete_definitions",
        description: "Delete all definitions from /swagger/definitions",
      },
    ],
  });

  switch (selectedOperation) {
    case "routes_generate_definitions":
      await scanAndGenerateDefinitions();
      break;

    case "delete_definitions":
      await deleteAllDefinitions();
      break;

    case "generate_swagger_documentation":
      await generateSwaggerDocumentation();
      break;
  }
  console.log("\nOperation done. Selection was: " + selectedOperation);
};

main().catch((error) => {
  console.error("Error:", error);
});
