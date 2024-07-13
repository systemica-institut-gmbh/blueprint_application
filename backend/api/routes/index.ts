import fs from "fs";
import path from "path";
import { router } from "./applicationRoutes";

/**
 * Dynamically mounts all routes exported from the index file in the specified directory.
 * If the directory exists, it imports the index file and mounts each route onto the router.
 * @remarks
 * Assumes that each route exported from index.ts is a function that can be mounted onto the router.
 */

// Get the directory path for your routes
const routesDir = path.join(__dirname, "../../../blueprint/backend/api/routes");

// Check if the directory exists
if (fs.existsSync(routesDir)) {
  // Construct the path to the index file
  const indexFile = path.join(routesDir, "index.ts");

  // Dynamically import the index file
  const routes = require(indexFile);

  // Mount all routes exported from index.ts onto the router
  Object.keys(routes).forEach((key) => {
    if (typeof routes[key] === "function") {
      // Mount the route using the key as the base path
      router.use("/", routes[key]);
    }
  });
}

// Export the router configured with all mounted routes
export { router };
