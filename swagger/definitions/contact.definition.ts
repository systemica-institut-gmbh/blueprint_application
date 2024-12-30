import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

import { createContactSchema } from "@blueprint/backend/api/schemas/contactSchema";

registry.registerPath({
  method: "post",
  path: "/api/contact/create",
  summary: "[POST] /api/contact/create",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Contact"],
  request: {
    body: {
      content: {
        "application/json": { schema: createContactSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
