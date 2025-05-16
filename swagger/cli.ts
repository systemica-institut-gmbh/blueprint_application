import { select } from "@inquirer/prompts";
import * as path from "path";
import chalk from "chalk";
import * as fs from "fs";

/**
 * Main CLI entrypoint for Swagger tools
 *
 * This CLI provides a unified interface for:
 * 1. Generating OpenAPI documentation from the codebase
 * 2. Generating entity definitions from the codebase
 */
async function main() {
  console.log(chalk.blue("=== Blueprint Swagger Tools ==="));
  console.log(
    chalk.gray(
      "This CLI provides tools for managing OpenAPI/Swagger documentation"
    )
  );

  // Check if directories exist or create them
  const definitionsDir = path.join(process.cwd(), "definitions");
  if (!fs.existsSync(definitionsDir)) {
    fs.mkdirSync(definitionsDir, { recursive: true });
  }

  const outputDir = path.join(process.cwd(), "output");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Ask user which tool they want to use
  const selectedOption = await select({
    message: "Select an operation:",
    choices: [
      {
        name: "Generate entity definitions from routes",
        value: "definition-generator",
        description: "Analyze routes and create OpenAPI entity definitions",
      },
      {
        name: "Generate OpenAPI document",
        value: "openapi-generator",
        description: "Create OpenAPI YAML document from entity definitions",
      },
      {
        name: "Run both operations (definitions + OpenAPI)",
        value: "both",
        description: "Generate definitions then create OpenAPI document",
      },
      {
        name: "Exit",
        value: "exit",
      },
    ],
  });

  switch (selectedOption) {
    case "definition-generator":
      console.log(chalk.blue("Starting definition generator..."));
      await runDefinitionGenerator();
      break;

    case "openapi-generator":
      console.log(chalk.blue("Starting OpenAPI generator..."));
      await runOpenApiGenerator();
      break;

    case "both":
      console.log(
        chalk.blue(
          "Running definition generator and OpenAPI generator in sequence..."
        )
      );
      await runDefinitionGenerator();
      await runOpenApiGenerator();
      break;

    case "exit":
      console.log(chalk.gray("Exiting..."));
      process.exit(0);

    default:
      console.error(chalk.red("Invalid option selected"));
      process.exit(1);
  }
}

/**
 * Runs the definition generator
 */
async function runDefinitionGenerator() {
  try {
    // Import the generator function
    const generateDefinitions = (await import("./definitionGenerator")).default;
    await generateDefinitions();
    console.log(chalk.green("✅ Definition generation complete"));
  } catch (error) {
    console.error(chalk.red("Error running definition generator:"), error);
  }
}

/**
 * Runs the OpenAPI generator
 */
async function runOpenApiGenerator() {
  try {
    // Import the generator function
    const generateOpenApi = (await import("./openApiGenerator")).default;
    await generateOpenApi();
    console.log(chalk.green("✅ OpenAPI document generation complete"));
  } catch (error) {
    console.error(chalk.red("Error running OpenAPI generator:"), error);
  }
}

// Start the CLI
main().catch((error) => {
  console.error(chalk.red("Unhandled error:"), error);
  process.exit(1);
});
