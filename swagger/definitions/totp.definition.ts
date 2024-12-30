import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

import {
  disable2FASchema,
  validateOtpSchema,
  updateOtpSchema,
} from "@blueprint/backend/api/schemas/totpSchema";

registry.registerPath({
  method: "post",
  path: "/api/totp/disable2FA",
  summary: "[POST] /api/totp/disable2FA",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Totp"],
  request: {
    body: {
      content: {
        "application/json": { schema: disable2FASchema },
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
  path: "/api/totp/validateOtp",
  summary: "[POST] /api/totp/validateOtp",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Totp"],
  request: {
    body: {
      content: {
        "application/json": { schema: validateOtpSchema },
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
  path: "/api/totp/updateOtp",
  summary: "[POST] /api/totp/updateOtp",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Totp"],
  request: {
    body: {
      content: {
        "application/json": { schema: updateOtpSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
