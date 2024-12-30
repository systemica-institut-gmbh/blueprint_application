import { select, input, checkbox } from "@inquirer/prompts";
import {
  generateEntityDefinitions,
  analyzeRoutes,
  groupRoutesByEntity,
  createProject,
} from "@blueprint/shared/utils/swagger";
import * as fs from "fs";
import * as path from "path";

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

  for (const entity in groupedRoutes) {
    const definitionsDir = path.join(process.cwd(), "definitions");
    const entityDefinitionFile = path.join(
      definitionsDir,
      `${entity.toLowerCase()}.definition.ts`
    );

    if (!fs.existsSync(definitionsDir)) {
      fs.mkdirSync(definitionsDir);
    }

    // Check if definition file already exists
    // If it does, ask user if they want to overwrite or skip
    if (fs.existsSync(entityDefinitionFile)) {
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
        entity,
        groupedRoutes[entity],
        definitionsDir,
        entityDefinitionFile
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
};

// Delete all definitions, delete all files in /swagger/definitions
const deleteAllDefinitions = async () => {
  console.log("Deleting all definitions");

  if (!fs.existsSync(path.join(process.cwd(), "definitions"))) {
    console.log("Definitions folder does not exist");
    return;
  }

  fs.rmSync(path.join(process.cwd(), "definitions"), {
    recursive: true,
  });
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
