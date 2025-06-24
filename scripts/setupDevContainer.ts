// install all node modules
// use ./manageNodePackages.ts

import { copyFileSync, existsSync } from "fs";
import { join } from "path";
import { manageNodePackages } from "./manageNodePackages";
import logger from "@blueprint/shared/utils/logging/logger";

async function setupDevContainer(): Promise<void> {
  logger.info("Setting up development environment...");

  try {
    // Step 1: Install all node modules
    logger.info("Installing node modules...");
    await manageNodePackages({
      nodePkgInstallationAction: "Install Node Packages",
    });
    logger.info("Node modules installation completed");

    // Step 2: Duplicate environment files
    logger.info("Setting up environment files...");

    const projectRoot = join(__dirname, "..");

    // Environment files to duplicate
    const envFiles = [
      {
        source: join(projectRoot, "backend", ".env.example.development"),
        target: join(projectRoot, "backend", ".env.development"),
        description: "backend/.env.development",
      },
      {
        source: join(projectRoot, "shared", ".env.example.development"),
        target: join(projectRoot, "shared", ".env.development"),
        description: "shared/.env.development",
      },
      {
        source: join(projectRoot, "frontend-shadcn", ".env.example.development"),
        target: join(projectRoot, "frontend-shadcn", ".env.development"),
        description: "frontend-shadcn/.env.development",
      },
    ];

    // Duplicate each environment file
    for (const envFile of envFiles) {
      if (existsSync(envFile.source)) {
        if (existsSync(envFile.target)) {
          logger.warn(`${envFile.description} already exists, skipping...`);
        } else {
          copyFileSync(envFile.source, envFile.target);
          logger.info(`Created ${envFile.description}`);
        }
      } else {
        logger.error(`Source file not found: ${envFile.source}`);
      }
    }

    logger.info("Development environment setup completed successfully!");
    logger.info("Next steps:");
    logger.info(
      "   • Review and update the .env.development files with your specific configuration"
    );
    logger.info("   • Start your development services");
  } catch (error) {
    logger.error("Error during setup:", (error as Error).message);
    process.exit(1);
  }
}

// Run the setup if this script is executed directly
if (require.main === module) {
  setupDevContainer();
}

export { setupDevContainer };
