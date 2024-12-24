import { registry, bearerAuth } from "../generator";

registry.registerPath({
  method: "post",
  path: "/api/keyRotation/",
  summary: "[POST] /api/keyRotation/",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["KEYROTATION"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
