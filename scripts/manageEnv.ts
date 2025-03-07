import chalk from "chalk";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import dotenvExpand from "dotenv-expand";
import { existsSync, readFileSync, writeFileSync } from "fs";
import inquirer from "inquirer";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { generateAssymetricKeysAndUpdateEnv } from "./generateKeys";

interface IManageEnvironmentArgs {
  scope?: string;
  envType?: string;
  forceReplaceEnvFiles?: boolean;
  forceReplaceKeys?: boolean;
}

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);
// const __filename = process.cwd();
// const __dirname = dirname(__filename);

const createEnvFile = async (
  envType: string,
  scope: string,
  forceReplace?: boolean
): Promise<void> => {
  const envFilePath = join(__dirname, "..", `${scope}/.env.${envType}`);
  const envExamplePath = join(
    __dirname,
    "..",
    `${scope}/.env.example.${envType}`
  );

  // Check if the .env file already exists to prevent overriding
  if (existsSync(envFilePath) && !forceReplace) {
    const { shouldContinue } = await inquirer.prompt([
      {
        type: "confirm",
        name: "shouldContinue",
        message: `${chalk.blueBright.bold(`${scope}/.env.${envType}`)} already exists! Do you want to continue?`,
        default: false,
      },
    ]);

    if (!shouldContinue) {
      return;
    }
  }

  const envExampleContent = readFileSync(envExamplePath, "utf-8");
  writeFileSync(envFilePath, envExampleContent);
  console.log(chalk.green(`Created ${envFilePath} successfully!`));
};

const processEnvFile = async (envFilePath: string): Promise<void> => {
  // Check if the `.env` file exists
  if (fs.existsSync(envFilePath)) {
    // Load the content of the `.env` file
    const envContent = fs.readFileSync(envFilePath, "utf-8");

    // Parse the `.env` file and handle multiline values
    const envConfig = dotenv.parse(envContent);

    // Expand variables (e.g., if referencing other variables in the `.env` file)
    const expandedConfig = dotenvExpand.expand({ parsed: envConfig }).parsed;

    // Log the result
    console.log("Parsed Environment Variables:", expandedConfig);
  } else {
    console.error(`Environment file not found at ${envFilePath}`);
    process.exit(1);
  }
};

export const manageEnvironment = async (args?: IManageEnvironmentArgs) => {
  let scope: string,
    envType: string,
    forceReplaceEnvFiles = false,
    forceReplaceKeys = false;

  if (args?.scope && args?.envType) {
    scope = args.scope;
    envType = args.envType;
    forceReplaceEnvFiles = args.forceReplaceEnvFiles ?? false;
    forceReplaceKeys = args.forceReplaceKeys ?? false;
  } else {
    const responses = await inquirer.prompt([
      {
        type: "list",
        name: "scope",
        message: "Select the scope:",
        choices: ["backend", "shared", "both"],
      },
      {
        type: "list",
        name: "envType",
        message: "Select the environment type:",
        choices: ["development", "staging", "production"],
      },
    ]);

    scope = responses.scope;
    envType = responses.envType;
  }

  if (scope === "both") {
    await createEnvFile(envType, "backend", forceReplaceEnvFiles);
    await createEnvFile(envType, "shared", forceReplaceEnvFiles);
  } else {
    await createEnvFile(envType, scope, forceReplaceEnvFiles);
  }

  await generateAssymetricKeysAndUpdateEnv(envType, forceReplaceKeys);
};

// Normalize paths for comparison
const normalizePath = (path: string): string =>
  path
    .replace(/\\/g, "/")
    .replace("%20", " ")
    .replace("///", "//")
    .toLowerCase();

// Check if the current module is the main module
// if (
//   normalizePath(import.meta.url) === normalizePath(`file://${process.argv[1]}`)
// ) {
if (normalizePath(__filename) === normalizePath(`file://${process.argv[1]}`)) {
  manageEnvironment();
}
