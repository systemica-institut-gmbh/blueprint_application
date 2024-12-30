import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

import {
  userIdSchema,
  updateUserSchema,
  updateUserNoteSchema,
  updateUserEmailPassSchema,
} from "@blueprint/backend/api/schemas/userSchema";

registry.registerPath({
  method: "post",
  path: "/api/user/getById",
  summary: "[POST] /api/user/getById",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["User"],
  request: {
    body: {
      content: {
        "application/json": { schema: userIdSchema },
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
  path: "/api/user/updateUserDetails",
  summary: "[POST] /api/user/updateUserDetails",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["User"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateUserSchema },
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
  method: "patch",
  path: "/api/user/updateUserNote",
  summary: "[PATCH] /api/user/updateUserNote",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["User"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateUserNoteSchema },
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
  path: "/api/user/updateUserEmailPass",
  summary: "[POST] /api/user/updateUserEmailPass",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["User"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateUserEmailPassSchema },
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
  path: "/api/user/bank",
  summary: "[POST] /api/user/bank",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["User"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/user/discount",
  summary: "[POST] /api/user/discount",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["User"],
  request: {},
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
