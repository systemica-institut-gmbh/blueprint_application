import { execSync } from "child_process";
import { existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url); // get the resolved path to the file
const __dirname = dirname(__filename); // get the name of the directory

// Directories to install node packages in
const directories = [
  "/",
  "/backend",
  "/frontend",
  "/shared",
  "/tasks",
  "/scripts",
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

function installPackages(dir) {
  const packageJsonPath = join(dir, "package.json");
  if (existsSync(packageJsonPath)) {
    console.log("\x1b[36m%s\x1b[0m", `\nInstalling packages in: ${dir}`);
    try {
      execSync("npm install", { cwd: dir, stdio: "inherit" });
    } catch (error) {
      console.error(`Failed to install packages in ${dir}:`, error.message);
    }
  } else {
    console.log("\x1b[31m", `\nNo package.json found in: ${dir}`);
  }
}

// Iterate over the directories and install packages
directories.forEach((relativeDir) => {
  const fullPath = join(basePath, relativeDir);
  installPackages(fullPath);
});
