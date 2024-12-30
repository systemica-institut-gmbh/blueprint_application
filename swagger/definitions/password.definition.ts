import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

import {
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@blueprint/backend/api/schemas/passwordSchema";
import {
  scheduleForgotPasswordEmailSchema,
  scheduleResetPasswordEmailSchema,
} from "@blueprint/tasks/api/schemas/passwordSchema";

registry.registerPath({
  method: "post",
  path: "/api/password/forgotPassword",
  summary: "[POST] /api/password/forgotPassword",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Password"],
  request: {
    body: {
      content: {
        "application/json": { schema: forgotPasswordSchema },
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
  method: "put",
  path: "/api/password/resetPassword",
  summary: "[PUT] /api/password/resetPassword",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Password"],
  request: {
    body: {
      content: {
        "application/json": { schema: resetPasswordSchema },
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
  path: "/api/password/forgot-password",
  summary: "[POST] /api/password/forgot-password",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Password"],
  request: {
    body: {
      content: {
        "application/json": { schema: scheduleForgotPasswordEmailSchema },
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
  path: "/api/password/reset-password",
  summary: "[POST] /api/password/reset-password",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Password"],
  request: {
    body: {
      content: {
        "application/json": { schema: scheduleResetPasswordEmailSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
