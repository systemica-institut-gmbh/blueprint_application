import fs from "fs";
import path from "path";
import middlewares from "./applicationMiddleware";

// Define the directory path where blueprint middleware files are located
const middlewareDir = path.join(
  __dirname,
  "../../../blueprint/backend/api/middleware"
);

// Object to store all blueprint middleware functions
const blueprintMiddlewares: any = {};

// Check if the directory exists
if (fs.existsSync(middlewareDir)) {
  // Read files in the middleware directory
  const files = fs.readdirSync(middlewareDir);

  // Iterate through each file
  files.forEach((file) => {
    // Exclude index.ts itself and only include TypeScript files
    if (file !== "index.ts" && file.endsWith(".ts")) {
      // Extract middleware name from file name
      const middlewareName = path.parse(file).name;
      // Require the middleware module
      const middlewareModule = require(path.join(middlewareDir, file));

      // Assuming each middleware exports a default function
      const middlewareFunction = middlewareModule.default;

      // Add middleware function to blueprintMiddlewares object
      blueprintMiddlewares[middlewareName] = middlewareFunction;
    }
  });
}

// Merge blueprint and application middlewares
const allMiddlewares = { ...blueprintMiddlewares, ...middlewares };

export default allMiddlewares;
