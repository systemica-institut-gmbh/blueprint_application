import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

import { reEncryptionSchema } from "@blueprint/backend/api/schemas/reEncryptionSchema";

registry.registerPath({
  method: "post",
  path: "/api/reEncryption/",
  summary: "[POST] /api/reEncryption/",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["ReEncryption"],
  request: {
    body: {
      content: {
        "application/json": { schema: reEncryptionSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
