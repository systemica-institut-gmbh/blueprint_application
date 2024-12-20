import chalk from "chalk";
import { existsSync, readFileSync, writeFileSync } from "fs";
import { createInterface } from "readline";
import { join, dirname } from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Check if --default flag is provided
const isDefaultFlagSet = process.argv.includes("--default");

const promptUser = (key, defaultValue) => {
  return new Promise((resolve) => {
    if (isDefaultFlagSet) {
      // If --default flag is set, use the default value without prompting
      console.log(`${chalk.blueBright.bold(key)} set to default value: ${chalk.gray(defaultValue)}`);
      resolve(defaultValue);
    } else {
      rl.question(
        `${chalk.bold(`Enter value for ${key}`)} ${chalk.gray(`> ${defaultValue}`)}: `,
        (answer) => {
          resolve(answer || defaultValue);
        }
      );
    }
  });
};

const createEnvFile = async (envType, scope) => {
  const envFilePath = join(__dirname, "..", `${scope}/.env.${envType}`);
  // prompt if env already exist to prevent overriding
  if (existsSync(envFilePath) && !isDefaultFlagSet) {
    const shouldContinue = await promptUser(`${chalk.blueBright.bold(`${scope}/.env.${envType}`)} already exist! Do you want to continue? (y/n)`, "n");
    if (shouldContinue.trim() == "n") {
      return;
    }
  }
  console.log('\n');

  const envExamplePath = join(__dirname, "..", `${scope}/.env.example`);
  const envExampleContent = readFileSync(envExamplePath, "utf-8");
  const envVariables = envExampleContent.split("\n").filter((line) => line && !line.startsWith("#"));

  const envValues = {};
  for (const variable of envVariables) {
    const [key, defaultValue] = variable.split("=");

    // Skip if key or defaultValue is missing
    if (!key || defaultValue === undefined) {
      console.error(chalk.red(`Invalid line in .env.example: ${variable}`));
      continue;
    }

    const userValue = await promptUser(chalk.blueBright.bold(key.trim()), defaultValue.trim());
    envValues[key.trim()] = userValue;
  }

  const envContent = Object.entries(envValues)
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  writeFileSync(envFilePath, envContent);
  console.log(chalk.green(`Created ${envFilePath} successfully!`));

};

const main = async () => {
  const envType = process.argv[3];
  const scope = process.argv[2];
  if (!["backend", "shared", "both"].includes(scope)) {
    console.error(chalk.red.bold(`Error: `) + chalk.yellow('Please specify the scope either ') + chalk.green('"backend"') + chalk.yellow(', ') + chalk.green('"shared"') + chalk.yellow(' or ') + chalk.green('"both"') + chalk.yellow(' as an argument.'));
    process.exit(1);
  }

  if (!["development", "staging"].includes(envType)) {
    console.error(chalk.red.bold('Error: ') + chalk.yellow('Please specify environment either ') + chalk.green('"development"') + chalk.yellow(' or ') + chalk.green('"staging"') + chalk.yellow(' as an argument.'));
    process.exit(1);
  }


  if (scope == "both") {
    await createEnvFile(envType, "backend");
    console.log("\n");
    await createEnvFile(envType, "shared");
  } else {
    await createEnvFile(envType, scope);
  }
  rl.close();
};

main();