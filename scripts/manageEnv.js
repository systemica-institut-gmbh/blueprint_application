import chalk from "chalk";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import dotenvExpand from "dotenv-expand";
import { existsSync, readFileSync, writeFileSync } from "fs";
import inquirer from "inquirer";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { generateAssymetricKeysAndUpdateEnv } from "./generateKeys.js";
import { createClient } from "@1password/sdk";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const serviceToken = process.env.ONE_PASSWORD_SERVICE_TOKEN;
console.log(serviceToken);

const sensitiveEnv = JSON.parse(fs.readFileSync("sensitiveEnv.json", "utf-8"));
console.log(sensitiveEnv);

export async function initializeOnePasswordClient() {
  return createClient({
    auth: serviceToken,
    integrationName: "My 1Password Integration",
    integrationVersion: "v1.0.0",
  });
}

async function fetchSecretsFromOnePassword(client) {
  const vaults = await client.vaults.listAll();
  let vaultId = null;

  for await (const vault of vaults) {
    vaultId = vault.id;
    break;
  }

  if (!vaultId) {
    throw new Error("Vault not found");
  }

  const items = await client.items.listAll(vaultId);
  let results = {};

  // Convert wildcard entries to regex patterns
  const regexPatterns = sensitiveEnv.title.map((title) =>
    title.includes("*") ? new RegExp(`^${title.replace(/\*/g, ".*")}$`) : title
  );

  for await (const item of items) {
    let retrievedItem = await client.items.get(item.vaultId, item.id);

    // Extract title
    const title = retrievedItem.title;

    // Extract credential value
    const credentialField = retrievedItem.fields.find(
      (field) => field.id === "credential"
    );
    const credentialValue = credentialField ? credentialField.value : null;

    // Check if the title matches any exact or regex-based pattern
    if (
      regexPatterns.some((pattern) =>
        typeof pattern === "string" ? pattern === title : pattern.test(title)
      )
    ) {
      results[title] = credentialValue;
    }
  }

  return results;
}
const client = await initializeOnePasswordClient();
const res = await fetchSecretsFromOnePassword(client);
console.log(res);

// Check if --default flag is provided
const isDefaultFlagSet = process.argv.includes("--default");

const createEnvFile = async (envType, scope) => {
  const envFilePath = join(__dirname, "..", `${scope}/.env.${envType}`);
  const envExamplePath = join(
    __dirname,
    "..",
    `${scope}/.env.example.${envType}`
  );

  // Check if the .env file already exists to prevent overriding
  if (existsSync(envFilePath) && !isDefaultFlagSet) {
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

const processEnvFile = async (envFilePath) => {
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

  // const envContent = readFileSync(envFilePath, "utf-8");
  // const envLines = envContent.split("\n").map((line) => line.replace("\r", ""));
  // const newEnvLines = [];

  // for (const line of envLines) {
  //   if (line.trim() === "" || line.startsWith("#")) {
  //     newEnvLines.push(line);
  //     continue;
  //   }

  //   const [key, value] = line.split("=");

  //   // Check if the line doesn't have '=' and is not empty
  //   if (!line.includes("=") && line.trim() !== "") {
  //     newEnvLines[newEnvLines.length - 1] += `\n${line}`;
  //     continue;
  //   }
  //   if (value) {
  //     newEnvLines.push(line);
  //   } else {
  //     const { newValue } = await inquirer.prompt([
  //       {
  //         type: "input",
  //         name: "newValue",
  //         message: `Enter value for ${chalk.yellow(key)}:`,
  //       },
  //     ]);
  //     newEnvLines.push(`${key}=${newValue}`);
  //   }
  // }

  // writeFileSync(envFilePath, newEnvLines.join("\n"));
  // console.log(chalk.green(`Processed ${envFilePath} successfully!`));
};

export const manageEnvironment = async () => {
  const { scope, envType } = await inquirer.prompt([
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

  if (scope == "both") {
    await createEnvFile(envType, "backend");
    await createEnvFile(envType, "shared");
  } else {
    await createEnvFile(envType, scope);
  }

  await generateAssymetricKeysAndUpdateEnv(envType);

  // if (scope == "both") {
  //   await processEnvFile(join(__dirname, "..", `backend/.env.${envType}`));
  //   await processEnvFile(join(__dirname, "..", `shared/.env.${envType}`));
  // } else {
  //   await processEnvFile(join(__dirname, "..", `${scope}/.env.${envType}`));
  // }
};

// Normalize paths for comparison
const normalizePath = (path) =>
  path
    .replace(/\\/g, "/")
    .replace("%20", " ")
    .replace("///", "//")
    .toLowerCase();

// Check if the current module is the main module
if (
  normalizePath(import.meta.url) === normalizePath(`file://${process.argv[1]}`)
) {
  manageEnvironment();
}
