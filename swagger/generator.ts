import path from "path";
import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import {
  registry,
  generateSwaggerDocumentation,
} from "@blueprint/shared/utils/swagger";

extendZodWithOpenApi(z);

(async () => {
  // Generate Swagger documentation for the application.
  await generateSwaggerDocumentation(
    // Directories to scan for definitions.
    [
      path.join(process.cwd(), "..", "backend", "definitions"),
      path.join(process.cwd(), "..", "tasks", "definitions"),
      path.join(process.cwd(), "..", "blueprint", "backend", "definitions"),
      path.join(process.cwd(), "..", "blueprint", "tasks", "definitions"),
    ],
    registry, // Registry of all definitions.
    path.join(__dirname, "output") // Output directory for the generated Swagger documentation.
  );
})();
