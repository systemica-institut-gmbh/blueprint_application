import { execSync } from "child_process";
import { existsSync, rmSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import inquirer from "inquirer";

// (will reallocate in the future if needed)
interface ManageNodePackagesArgs {
  nodePkgInstallationAction?: string;
}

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
const projectRoot = join(process.cwd(), "..");
// const basePath = join(__dirname, "..");

function installNodePackages(): void {
  directories.forEach((relativeDir) => {
    const fullPath = join(projectRoot, relativeDir);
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
    const nodeModulesPath = join(projectRoot, dir, "node_modules");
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
          "Don't Install Node Packages",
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

if (require.main === module) {
  manageNodePackages();
}

export { manageNodePackages };
