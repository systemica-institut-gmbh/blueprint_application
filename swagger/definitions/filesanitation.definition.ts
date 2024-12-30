import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

registry.registerPath({
  method: "post",
  path: "/api/fileSanitation/getSanitationToken",
  summary: "[POST] /api/fileSanitation/getSanitationToken",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["FileSanitation"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/fileSanitation/processFile",
  summary: "[POST] /api/fileSanitation/processFile",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["FileSanitation"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
