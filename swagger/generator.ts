import path from "path";
import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import {
  registry,
  generateSwaggerDocumentation,
} from "@blueprint/shared/utils/swagger";

extendZodWithOpenApi(z);

(async () => {
  await generateSwaggerDocumentation(
    [
      path.join(process.cwd(), "..", "backend", "definitions"),
      path.join(process.cwd(), "..", "tasks", "definitions"),
      path.join(process.cwd(), "..", "blueprint", "backend", "definitions"),
      path.join(process.cwd(), "..", "blueprint", "tasks", "definitions"),
    ],
    registry,
    path.join(__dirname, "output")
  );
})();
