// install all node modules
// use ./manageNodePackages.ts

import { copyFileSync, existsSync } from "fs";
import { join } from "path";
import { manageNodePackages } from "./manageNodePackages";

async function setupDevContainer(): Promise<void> {
  console.log(
    "\x1b[36m%s\x1b[0m",
    "🚀 Setting up development environment...\n"
  );

  try {
    // Step 1: Install all node modules
    console.log("\x1b[36m%s\x1b[0m", "📦 Installing node modules...");
    await manageNodePackages({
      nodePkgInstallationAction: "Install Node Packages",
    });
    console.log(
      "\x1b[32m%s\x1b[0m",
      "✅ Node modules installation completed\n"
    );

        // Step 2: Duplicate environment files
    console.log("\x1b[36m%s\x1b[0m", "🔧 Setting up environment files...");
    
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
    ];

    // Duplicate each environment file
    for (const envFile of envFiles) {
      if (existsSync(envFile.source)) {
        if (existsSync(envFile.target)) {
          console.log(
            "\x1b[33m%s\x1b[0m",
            `⚠️  ${envFile.description} already exists, skipping...`
          );
        } else {
          copyFileSync(envFile.source, envFile.target);
          console.log("\x1b[32m%s\x1b[0m", `✅ Created ${envFile.description}`);
        }
      } else {
        console.log(
          "\x1b[31m%s\x1b[0m",
          `❌ Source file not found: ${envFile.source}`
        );
      }
    }

    console.log(
      "\x1b[32m%s\x1b[0m",
      "\n🎉 Development environment setup completed successfully!"
    );
    console.log("\x1b[36m%s\x1b[0m", "\nNext steps:");
    console.log(
      "   • Review and update the .env.development files with your specific configuration"
    );
    console.log("   • Start your development services");
  } catch (error) {
    console.error(
      "\x1b[31m%s\x1b[0m",
      "❌ Error during setup:",
      (error as Error).message
    );
    process.exit(1);
  }
}

// Run the setup if this script is executed directly
if (require.main === module) {
  setupDevContainer();
}

export { setupDevContainer };
