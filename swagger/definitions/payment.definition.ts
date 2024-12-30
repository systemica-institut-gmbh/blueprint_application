import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

import {
  scheduleAdHocPaymentSchema,
  scheduleSubscriptionPaymentSchema,
  scheduleCancelSubscriptionPaymentSchema,
} from "@blueprint/tasks/api/schemas/paymentSchema";

registry.registerPath({
  method: "post",
  path: "/api/payment/ad-hoc",
  summary: "[POST] /api/payment/ad-hoc",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Payment"],
  request: {
    body: {
      content: {
        "application/json": { schema: scheduleAdHocPaymentSchema },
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
  path: "/api/payment/subscription",
  summary: "[POST] /api/payment/subscription",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Payment"],
  request: {
    body: {
      content: {
        "application/json": { schema: scheduleSubscriptionPaymentSchema },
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
  path: "/api/payment/cancel-subscription",
  summary: "[POST] /api/payment/cancel-subscription",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Payment"],
  request: {
    body: {
      content: {
        "application/json": { schema: scheduleCancelSubscriptionPaymentSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
