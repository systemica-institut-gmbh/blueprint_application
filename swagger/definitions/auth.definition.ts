import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

import { authSchema } from "@blueprint/backend/api/schemas/authSchema";

registry.registerPath({
  method: "post",
  path: "/api/auth/register",
  summary: "[POST] /api/auth/register",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: {
    body: {
      content: {
        "application/json": { schema: authSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/auth/login",
  summary: "[POST] /api/auth/login",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: {
    body: {
      content: {
        "application/json": { schema: authSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
