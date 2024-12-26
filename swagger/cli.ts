import { select, input, checkbox } from "@inquirer/prompts";
import {
  generateEntityDefinitions,
  analyzeRoutes,
  groupRoutesByEntity,
} from "./generator_v2";
import * as fs from "fs";
import * as path from "path";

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
  }
  console.log(selectedOperation);
};

main().catch((error) => {
  console.error("Error:", error);
});
