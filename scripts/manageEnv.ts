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

// (will reallocate in the future if needed)
interface IManageEnvironmentArgs {
  scope?: string;
  envType?: string;
  forceReplaceEnvFiles?: boolean;
  forceReplaceKeys?: boolean;
}

const createEnvFile = async (
  envType: string,
  scope: string,
  forceReplace?: boolean
): Promise<void> => {
  const projectRoot = join(__dirname, "..", ".."); 
  const envFilePath = join(projectRoot, scope, `.env.${envType}`);
  const envExamplePath = join(projectRoot, scope, `.env.example.${envType}`);;

  // Check if the .env.example file exists
  if (!existsSync(envExamplePath)) {
    console.error(chalk.red(`Error: Missing ${envExamplePath}.`));
    console.error(
      chalk.yellow(`Please create the file or check the file name.`)
    );
    process.exit(1);
  }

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
      console.log(chalk.yellow(`Skipped ${envFilePath} creation.`));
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
  let scopes: string[] = [];
  let envType: string;
  let forceReplaceEnvFiles = false;
  let forceReplaceKeys = false;

  if (args?.scope && args?.envType) {
    scopes = Array.isArray(args.scope) ? args.scope : [args.scope];
    envType = args.envType;
    forceReplaceEnvFiles = args.forceReplaceEnvFiles ?? false;
    forceReplaceKeys = args.forceReplaceKeys ?? false;
  } else {
    const responses = await inquirer.prompt([
      {
        type: "checkbox",
        name: "scopes",
        message: "Select the scope:",
        choices: ["backend", "shared", "tasks", "worker", "all"],
      },
      {
        type: "list",
        name: "envType",
        message: "Select the environment type:",
        choices: ["development", "staging", "production"],
      },
    ]);
    scopes = responses.scopes;
    envType = responses.envType;
  }

  if (scopes.includes("all")) {
    scopes = ["backend", "shared", "tasks", "worker"];
  }

  for (const scope of scopes) {
    await createEnvFile(envType, scope, forceReplaceEnvFiles);
  }

  await generateAssymetricKeysAndUpdateEnv(envType, forceReplaceKeys);
};
