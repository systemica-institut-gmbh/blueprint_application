import fs from "fs";
import path from "path";
import inquirer from "inquirer";
import { execSync } from "child_process";
import { fileURLToPath } from "url";
import chalk from "chalk";
import { manageNodePackages } from "./manageNodePackages.js";
import { manageEnvironment } from "./manageEnv.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// @todo: change deleteDataFolder to deleteMongodbDataFolder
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
  console.log(
    chalk.green("Data folder hasn't been found. Skipping this process!")
  );
};

const setupProject = async () => {
  await manageEnvironment();
  await manageNodePackages();
  await deleteDataFolder();

  console.log(chalk.green("Project setup completed successfully!"));

  console.log(chalk.blue("\nFinal steps:"));
  console.log(chalk.blue("1. cd .."));
  console.log(chalk.blue("2. npm run dev"));

  process.exit(0);
};

setupProject();
