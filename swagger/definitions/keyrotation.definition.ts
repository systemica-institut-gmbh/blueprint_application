import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

registry.registerPath({
  method: "post",
  path: "/api/keyRotation/",
  summary: "[POST] /api/keyRotation/",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["KeyRotation"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
