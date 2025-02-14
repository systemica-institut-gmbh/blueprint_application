import chalk from "chalk";
import fs from "fs";
import path from "path";
import { existsSync, readFileSync, writeFileSync } from "fs";
import inquirer from "inquirer";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { generateAssymetricKeysAndUpdateEnv } from "./generateKeys.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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
  const envContent = readFileSync(envFilePath, "utf-8");
  const envLines = envContent.split("\n").map((line) => line.replace("\r", ""));
  const newEnvLines = [];

  for (const line of envLines) {
    if (line.trim() === "" || line.startsWith("#")) {
      newEnvLines.push(line);
      continue;
    }

    const [key, value] = line.split("=");
    if (value) {
      newEnvLines.push(line);
    } else {
      const { newValue } = await inquirer.prompt([
        {
          type: "input",
          name: "newValue",
          message: `Enter value for ${chalk.yellow(key)}:`,
        },
      ]);
      newEnvLines.push(`${key}=${newValue}`);
    }
  }

  writeFileSync(envFilePath, newEnvLines.join("\n"));
  console.log(chalk.green(`Processed ${envFilePath} successfully!`));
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
    await processEnvFile(join(__dirname, "..", `backend/.env.${envType}`));
    await processEnvFile(join(__dirname, "..", `shared/.env.${envType}`));
  } else {
    await createEnvFile(envType, scope);
    await processEnvFile(join(__dirname, "..", `${scope}/.env.${envType}`));
  }

  await generateAssymetricKeysAndUpdateEnv(envType);
};
