import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

import {
  setNecessaryCookiesSchema,
  deleteAllCookiesSchema,
  setCookieSchema,
  deleteCookieSchema,
} from "@blueprint/backend/api/schemas/cookieSchema";

registry.registerPath({
  method: "post",
  path: "/api/cookie/set-necessary",
  summary: "[POST] /api/cookie/set-necessary",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cookie"],
  request: {
    body: {
      content: {
        "application/json": { schema: setNecessaryCookiesSchema },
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
  method: "delete",
  path: "/api/cookie/delete-all",
  summary: "[DELETE] /api/cookie/delete-all",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cookie"],
  request: {
    query: deleteAllCookiesSchema,
  },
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
  tags: ["Cookie"],
  request: {
    body: {
      content: {
        "application/json": { schema: setCookieSchema },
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
  method: "delete",
  path: "/api/cookie/delete",
  summary: "[DELETE] /api/cookie/delete",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cookie"],
  request: {
    query: deleteCookieSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
