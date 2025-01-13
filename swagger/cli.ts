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

/**
 * A map of definition directories.
 * @type {Object.<string, string>}
 */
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

    // categorize routes by scope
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

  // Generate definitions for each entity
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

/**
 * Asynchronously deletes all definition directories specified in the `definitionsDirMap`.
 *
 * This function iterates over each directory in the `definitionsDirMap` and checks if it exists.
 * If a directory exists, it is removed recursively. If a directory does not exist, a message is logged.
 *
 * @returns {Promise<void>} A promise that resolves when all directories have been processed.
 */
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

/**
 * The main function that is executed when the script is run.
 *
 * This function prompts the user to select an operation and executes the corresponding function.
 *
 * @async
 * @function main
 * @returns {Promise<void>} A promise that resolves when the operation is complete.
 */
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
