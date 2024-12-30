import path from "path";
import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { generateSwaggerDocumentation } from "@blueprint/shared/utils/swagger";

extendZodWithOpenApi(z);

export const registry = new OpenAPIRegistry();

export const bearerAuth = registry.registerComponent(
  "securitySchemes",
  "bearerAuth",
  {
    type: "apiKey",
    name: "x-access-token",
    in: "header",
  }
);

(async () => {
  await generateSwaggerDocumentation(
    path.join(process.cwd(), "definitions"),
    registry,
    path.join(__dirname, "output")
  );
})();
