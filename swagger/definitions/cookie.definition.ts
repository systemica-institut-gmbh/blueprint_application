import { registry, bearerAuth } from "../generator";

registry.registerPath({
  method: "post",
  path: "/api/cookie/set-necessary",
  summary: "[POST] /api/cookie/set-necessary",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["COOKIE"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/cookie/delete-all",
  summary: "[DELETE] /api/cookie/delete-all",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["COOKIE"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/cookie/set",
  summary: "[POST] /api/cookie/set",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["COOKIE"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/cookie/delete",
  summary: "[DELETE] /api/cookie/delete",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["COOKIE"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
