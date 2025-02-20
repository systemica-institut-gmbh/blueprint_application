import fs from "fs";
import path from "path";
import inquirer from "inquirer";
import { execSync } from "child_process";
import { fileURLToPath } from "url";
import chalk from "chalk";
import { manageNodePackages } from "./manageNodePackages.js";
import { manageEnvironment } from "./manageEnv.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const deleteMongodbDataFolder = async (args) => {
  const dataFolderPath = path.join(__dirname, "..", "data");

  let confirmDelete = args?.confirmDeleteMongodbDataFolder;

  if (fs.existsSync(dataFolderPath)) {
    if (confirmDelete === undefined) {
      const { confirm } = await inquirer.prompt([
        {
          type: "confirm",
          name: "confirm",
          message: "The data folder found. Do you want to delete it?",
        },
      ]);
      confirmDelete = confirm;
    }

    if (!confirmDelete) {
      console.log(chalk.yellow("Stopping the process..."));
      return;
    }

    fs.rmdirSync(dataFolderPath, { recursive: true });
    console.log(chalk.green("Data folder deleted successfully!"));
  } else {
    console.log(
      chalk.green("Data folder hasn't been found. Skipping this process!")
    );
  }
};

const setupProject = async (args) => {
  await manageEnvironment(args);
  await manageNodePackages(args);
  await deleteMongodbDataFolder(args);

  console.log(chalk.green("Project setup completed successfully!"));

  console.log(chalk.blue("\nFinal steps:"));
  console.log(chalk.blue("1. cd .."));
  console.log(chalk.blue("2. npm run dev"));

  process.exit(0);
};

// Normalize paths for comparison
const normalizePath = (path) =>
  path
    .replace(/\\/g, "/")
    .replace("%20", " ")
    .replace("///", "//")
    .toLowerCase();

// node init.js backend|shared|both development|staging|production
// node init.js both development --force-replace-env-files --force-replace-keys
if (
  normalizePath(import.meta.url) ===
    normalizePath(`file://${process.argv[1]}`) &&
  process.argv.length > 2
) {
  const args = {
    scope: process.argv[2], // e.g., "backend"
    envType: process.argv[3], // e.g., "development"
    forceReplaceEnvFiles: process.argv.includes("--force-replace-env-files"),
    forceReplaceKeys: process.argv.includes("--force-replace-keys"),
    nodePkgInstallationAction: "Install Node Packages",
    confirmDeleteMongodbDataFolder: true,
  };
  console.log(args);
  setupProject(args);
} else {
  setupProject();
}
