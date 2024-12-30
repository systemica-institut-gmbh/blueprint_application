import { registry, bearerAuth } from "../generator";

import { scheduleCyclicJobSchema } from "@blueprint/tasks/api/schemas/paymentSchema";

registry.registerPath({
  method: "post",
  path: "/api/schedule/cycle",
  summary: "[POST] /api/schedule/cycle",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Schedule"],
  request: {
    body: {
      content: {
        "application/json": { schema: scheduleCyclicJobSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
