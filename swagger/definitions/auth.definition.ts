import { authValidationSchema } from "@blueprint/backend/api/schemas/authSchema";
import { bearerAuth, registry } from "../generator";

registry.registerPath({
  method: "post",
  path: "/auth/login",
  summary: "Email-Pass/Google Login",
  description:
    "Email-Pass Login, or with Google (Code Flow), successfull respond with user data and token data.",
  security: [],
  tags: ["Authentication"],
  request: {
    body: {
      content: {
        "application/json": { schema: authValidationSchema },
      },
    },
  },
  responses: {
    200: {
      description: "Object with user data and token data.",
    },
  },
});
