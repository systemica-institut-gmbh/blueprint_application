import { execSync } from "child_process";
import { existsSync, rmSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import inquirer from "inquirer";

// (will reallocate in the future if needed)
interface ManageNodePackagesArgs {
  nodePkgInstallationAction?: string;
}

// Directory configuration interface
interface DirectoryConfig {
  path: string;
  npmArgs?: string; // Additional npm arguments as a direct string
}

// Directories to install node packages in with their configuration
const directories: DirectoryConfig[] = [
  { path: "/" },
  { path: "/backend" },
  { path: "/frontend" },
  { path: "/frontend-shadcn" },
  { path: "/shared" },
  { path: "/worker" },
  { path: "/swagger" },
  { path: "/blueprint/backend" },
  { path: "/blueprint/frontend" },
  {
    path: "/blueprint/frontend-shadcn",
    npmArgs: "--legacy-peer-deps",
  },
  { path: "/blueprint/shared" },
  { path: "/blueprint/worker" },
];

// Base path (relative to the script location)
const projectRoot = join(process.cwd(), "..");
// const basePath = join(__dirname, "..");

function installNodePackages(): void {
  directories.forEach((dirConfig) => {
    const { path: relativeDir, npmArgs } = dirConfig;
    const fullPath = join(projectRoot, relativeDir);
    const packageJsonPath = join(fullPath, "package.json");

    if (existsSync(packageJsonPath)) {
      console.log("\x1b[36m%s\x1b[0m", `\nInstalling packages in: ${fullPath}`);
      try {
        // Use any additional npm args if provided
        const installCommand = npmArgs
          ? `npm install ${npmArgs}`
          : "npm install";

        if (npmArgs) {
          console.log(
            "\x1b[33m%s\x1b[0m",
            `Using additional npm arguments: ${npmArgs}`
          );
        }

        execSync(installCommand, {
          cwd: fullPath,
          stdio: "inherit",
        });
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

function deleteNodePackages(directoryConfigs: DirectoryConfig[]): void {
  directoryConfigs.forEach((dirConfig) => {
    const nodeModulesPath = join(projectRoot, dirConfig.path, "node_modules");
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
