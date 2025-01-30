import fs from "fs";
import path from "path";
import inquirer from "inquirer";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const duplicateEnvFile = async (envPath, envName) => {
  // Check if the env file already exists
  if (fs.existsSync(envPath)) {
    // Ask the user to confirm the action
    const { confirm } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message: `${envName} already exists. Do you want to overwrite it?`,
      },
    ]);

    // If the user denies, skip the action
    if (!confirm) {
      console.log(`Skipping ${envName} duplication...`);
      return;
    }
  }

  // Duplicate the example env file
  fs.copyFileSync(path.join(__dirname, "..", envName, ".env.example"), envPath);
  console.log(`${envName} duplicated successfully!`);
};

const installDependencies = async () => {
  // Ask the user to confirm the action
  const { confirm } = await inquirer.prompt([
    {
      type: "confirm",
      name: "confirm",
      message: "Do you want to install all dependencies?",
    },
  ]);

  // If the user denies, stop the process
  if (!confirm) {
    console.log("Stopping the process...");
    return;
  }

  // Install all dependencies
  execSync("node ./install-node-packages.js", { stdio: "inherit" });
  console.log("All dependencies installed successfully!");
};

// Function to delete the data folder
const deleteDataFolder = async () => {
  const dataFolderPath = path.join(__dirname, "..", "data");

  // Check if the data folder already exists
  if (fs.existsSync(dataFolderPath)) {
    // Ask the user to confirm the action
    const { confirm } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message: "The data folder found. Do you want to delete it?",
      },
    ]);

    // If the user denies, stop the process
    if (!confirm) {
      console.log("Stopping the process...");
      return;
    }

    // Delete the data folder
    fs.rmdirSync(dataFolderPath, { recursive: true });
    console.log("Data folder deleted successfully!");
  }
};

// main func
const setupProject = async () => {
  // Duplicate the backend env file
  await duplicateEnvFile(
    path.join(__dirname, "..", "backend", ".env.development"),
    "backend env"
  );

  // Duplicate the shared env file
  await duplicateEnvFile(
    path.join(__dirname, "..", "shared", ".env.development"),
    "shared env"
  );

  // generate public key and private key and update the corresponding key
  throw new Error("Not implemented!");

  // Install all dependencies
  await installDependencies();

  // Create the data folder
  await deleteDataFolder();

  // Print the success message
  console.log("Project setup completed successfully!");

  // print final steps
  console.log("Next Steps:");
  console.log("cd ..");
  console.log("npm run dev");
};

setupProject();

// Run the script using the following command:
// node scripts/init.js
