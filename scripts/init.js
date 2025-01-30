import fs from "fs";
import path from "path";
import inquirer from "inquirer";
import { execSync } from "child_process";
import { fileURLToPath } from "url";
import chalk from "chalk";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const loadConfig = (envPath) => {
  const envConfig = fs.readFileSync(envPath, "utf8");
  envConfig.split("\n").forEach((line) => {
    const [key, value] = line.split("=");
    process.env[key] = value;
  });
};

const updateEnvFile = async (envPath, newValues) => {
  const env = fs.readFileSync(envPath, "utf8");
  const envConfig = env
    .split("\n")
    .map((line) => {
      const [key, value] = line.split("=");
      if (newValues[key]) {
        return `${key}=${newValues[key]}`;
      }
      return line;
    })
    .join("\n");

  fs.writeFileSync(envPath, envConfig);
  console.log(chalk.green(`${envPath} updated successfully!`));
};

const duplicateEnvFile = async (envPath, envName) => {
  if (fs.existsSync(envPath)) {
    const { confirm } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message: `${envName} already exists. Do you want to overwrite it?`,
      },
    ]);

    if (!confirm) {
      console.log(chalk.yellow(`Skipping ${envName} duplication...`));
      return;
    }
  }

  fs.copyFileSync(path.join(__dirname, "..", envName, ".env.example"), envPath);
  console.log(chalk.green(`${envName} duplicated successfully!`));
};

const generateAssymetricKeysAndUpdateEnv = async () => {
  loadConfig(path.join(__dirname, "..", "shared", ".env.development"));
  loadConfig(path.join(__dirname, "..", "backend", ".env.development"));

  if (process.env.S2S_PUBLIC_KEY && process.env.S2S_PRIVATE_KEY) {
    const { confirm } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message:
          "The keys already exist in the env files. Do you want to overwrite them?",
      },
    ]);

    if (!confirm) {
      console.log(chalk.yellow("Skipping key generation..."));
      return;
    }
  }

  if (
    fs.existsSync(path.join(__dirname, "private_key.pem")) &&
    fs.existsSync(path.join(__dirname, "public_key.pem"))
  ) {
    const { confirm } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message: "The keys already exist. Do you want to overwrite them?",
      },
    ]);

    if (!confirm) {
      console.log(chalk.yellow("Skipping key generation..."));
      return;
    }
  }

  execSync("node ./generateKeys.js", { stdio: "inherit" });

  const privateKey = fs.readFileSync(
    path.join(__dirname, "private_key.pem"),
    "utf8"
  );
  const publicKey = fs.readFileSync(
    path.join(__dirname, "public_key.pem"),
    "utf8"
  );

  await updateEnvFile(
    path.join(__dirname, "..", "backend", ".env.development"),
    { S2S_PRIVATE_KEY: privateKey }
  );

  await updateEnvFile(
    path.join(__dirname, "..", "shared", ".env.development"),
    { S2S_PUBLIC_KEY: publicKey }
  );
};

const installDependencies = async () => {
  const { confirm } = await inquirer.prompt([
    {
      type: "confirm",
      name: "confirm",
      message: "Do you want to install all dependencies?",
    },
  ]);

  if (!confirm) {
    console.log(chalk.yellow("Stopping the process..."));
    return;
  }

  execSync("node ./install-node-packages.js", { stdio: "inherit" });
  console.log(chalk.green("All dependencies installed successfully!"));
};

const deleteDataFolder = async () => {
  const dataFolderPath = path.join(__dirname, "..", "data");

  if (fs.existsSync(dataFolderPath)) {
    const { confirm } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message: "The data folder found. Do you want to delete it?",
      },
    ]);

    if (!confirm) {
      console.log(chalk.yellow("Stopping the process..."));
      return;
    }

    fs.rmdirSync(dataFolderPath, { recursive: true });
    console.log(chalk.green("Data folder deleted successfully!"));
  }
};

const setupProject = async () => {
  await duplicateEnvFile(
    path.join(__dirname, "..", "backend", ".env.development"),
    "backend env"
  );

  await duplicateEnvFile(
    path.join(__dirname, "..", "shared", ".env.development"),
    "shared env"
  );

  await generateAssymetricKeysAndUpdateEnv();
  await installDependencies();
  await deleteDataFolder();

  console.log(chalk.green("Project setup completed successfully!"));

  console.log(chalk.blue("\nFinal steps:"));
  console.log(chalk.blue("1. cd .."));
  console.log(chalk.blue("2. npm run dev"));

  process.exit(0);
};

setupProject();
