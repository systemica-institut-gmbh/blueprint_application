import { execSync } from "child_process";
import { existsSync, rmSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import inquirer from "inquirer";

interface ManageNodePackagesArgs {
  nodePkgInstallationAction?: string;
}

// const __filename = fileURLToPath(import.meta.url); // get the resolved path to the file
// const __filename = process.cwd();
// const __dirname = dirname(__filename); // get the name of the directory

// Directories to install node packages in
const directories: string[] = [
  "/",
  "/backend",
  "/frontend",
  "/shared",
  "/tasks",
  "/worker",
  "/swagger",
  "/blueprint/backend",
  "/blueprint/frontend",
  "/blueprint/shared",
  "/blueprint/tasks",
  "/blueprint/worker",
];

// Base path (relative to the script location)
const basePath = join(__dirname, "..");

function installNodePackages(): void {
  directories.forEach((relativeDir) => {
    const fullPath = join(basePath, relativeDir);
    const packageJsonPath = join(fullPath, "package.json");
    if (existsSync(packageJsonPath)) {
      console.log("\x1b[36m%s\x1b[0m", `\nInstalling packages in: ${fullPath}`);
      try {
        execSync("npm install", { cwd: fullPath, stdio: "inherit" });
      } catch (error) {
        console.error(
          `Failed to install packages in ${fullPath}:`,
          (error as Error).message
        );
      }
    } else {
      console.log("\x1b[31m", `\nNo package.json found in: ${fullPath}`);
    }
  });
}

function deleteNodePackages(directories: string[]): void {
  directories.forEach((dir) => {
    const nodeModulesPath = join(basePath, dir, "node_modules");
    if (existsSync(nodeModulesPath)) {
      console.log(`Deleting ${nodeModulesPath}`);
      rmSync(nodeModulesPath, { recursive: true, force: true });
    }
  });
}

async function manageNodePackages(
  args?: ManageNodePackagesArgs
): Promise<void> {
  let action: string;

  if (args?.nodePkgInstallationAction) {
    action = args.nodePkgInstallationAction;
  } else {
    const answers = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message:
          "Manage node modules in all work scope. What do you want to do?",
        choices: [
          "Install Node Packages",
          "Delete Node Packages",
          "Skip this step",
        ],
      },
    ]);

    action = answers.action;
  }

  if (action === "Skip this step") {
    return;
  } else if (action === "Install Node Packages") {
    installNodePackages();
  } else if (action === "Delete Node Packages") {
    deleteNodePackages(directories);
  }
}

// Normalize paths for comparison
const normalizePath = (path: string) =>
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
  manageNodePackages();
}

export { manageNodePackages };
