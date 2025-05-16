import { registry, bearerAuth } from "@blueprint/shared/utils/docs/swagger";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "@blueprint/shared/config/validation/zodConfig";
import { createRequest, createStandardResponses } from "../definitionUtils";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

import {
  validateSignupSchema,
  validateOtpInitiationSchema,
  validateOtpInputSchema,
  validateGoogleFlowSchema,
  validateGoogleSchema,
  validateEmailSigninSchema,
  validateFactorSigninSchema,
  validateUpdateAuthPreferenceSchema,
  validateAccountRecoverySchema,
  validateGetRecoveryCodesSchema,
  validatePasskeySignupOptionSchema,
} from "@blueprint/backend/api/schemas/auth/authSchema";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@blueprint/backend/api/schemas/auth/passwordSchema";
import {
  disable2FASchema,
  validateOtpSchema,
  updateOtpSchema,
  validateTotpStatusSchema,
} from "@blueprint/backend/api/schemas/auth/totpSchema";

/**
 * Simplified Swagger Definition for Auth
 *
 * This file contains OpenAPI path registrations for auth-related endpoints.
 * It uses a direct approach to extract schema components:
 *
 * 1. body - For request bodies (POST/PUT/PATCH methods)
 * 2. params - For path parameters
 * 3. query - For query parameters
 *
 * The schema structure is expected to follow the format:
 * z.object({
 *   body: z.object({ ... }),
 *   params: z.object({ ... }),
 *   query: z.object({ ... })
 * })
 */

// POST /api/auth/signup
registry.registerPath({
  method: "post",
  path: "/api/auth/signup",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(validateSignupSchema, "validateSignupSchema", "post"),
  responses: createStandardResponses(),
});

// POST /api/auth/signup/otp
registry.registerPath({
  method: "post",
  path: "/api/auth/signup/otp",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validateOtpInitiationSchema,
    "validateOtpInitiationSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// POST /api/auth/signup/verify-otp
registry.registerPath({
  method: "post",
  path: "/api/auth/signup/verify-otp",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validateOtpInputSchema,
    "validateOtpInputSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// POST /api/auth/google
registry.registerPath({
  method: "post",
  path: "/api/auth/google",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validateGoogleFlowSchema,
    "validateGoogleFlowSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// GET /api/auth/google/redirect
registry.registerPath({
  method: "get",
  path: "/api/auth/google/redirect",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(validateGoogleSchema, "validateGoogleSchema", "get"),
  responses: createStandardResponses(),
});

// POST /api/auth/signin/email
registry.registerPath({
  method: "post",
  path: "/api/auth/signin/email",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validateEmailSigninSchema,
    "validateEmailSigninSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// POST /api/auth/signin/first-factor
registry.registerPath({
  method: "post",
  path: "/api/auth/signin/first-factor",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validateFactorSigninSchema,
    "validateFactorSigninSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// POST /api/auth/signin/second-factor
registry.registerPath({
  method: "post",
  path: "/api/auth/signin/second-factor",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validateFactorSigninSchema,
    "validateFactorSigninSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// POST /api/auth/preference
registry.registerPath({
  method: "post",
  path: "/api/auth/preference",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validateUpdateAuthPreferenceSchema,
    "validateUpdateAuthPreferenceSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// POST /api/auth/recovery
registry.registerPath({
  method: "post",
  path: "/api/auth/recovery",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validateAccountRecoverySchema,
    "validateAccountRecoverySchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// POST /api/auth/recovery/codes
registry.registerPath({
  method: "post",
  path: "/api/auth/recovery/codes",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validateGetRecoveryCodesSchema,
    "validateGetRecoveryCodesSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// POST /api/auth/passkey/signup-options
registry.registerPath({
  method: "post",
  path: "/api/auth/passkey/signup-options",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validatePasskeySignupOptionSchema,
    "validatePasskeySignupOptionSchema",
    "post",
  ),
  responses: createStandardResponses(),
});

// POST /api/auth/forgot-password
registry.registerPath({
  method: "post",
  path: "/api/auth/forgot-password",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(forgotPasswordSchema, "forgotPasswordSchema", "post"),
  responses: createStandardResponses(),
});

// PUT /api/auth/reset-password
registry.registerPath({
  method: "put",
  path: "/api/auth/reset-password",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(resetPasswordSchema, "resetPasswordSchema", "put"),
  responses: createStandardResponses(),
});

// POST /api/auth/disable-2fa
registry.registerPath({
  method: "post",
  path: "/api/auth/disable-2fa",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(disable2FASchema, "disable2FASchema", "post"),
  responses: createStandardResponses(),
});

// POST /api/auth/validate-otp
registry.registerPath({
  method: "post",
  path: "/api/auth/validate-otp",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(validateOtpSchema, "validateOtpSchema", "post"),
  responses: createStandardResponses(),
});

// POST /api/auth/update-otp
registry.registerPath({
  method: "post",
  path: "/api/auth/update-otp",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(updateOtpSchema, "updateOtpSchema", "post"),
  responses: createStandardResponses(),
});

// GET /api/auth/totp-status/:userId
registry.registerPath({
  method: "get",
  path: "/api/auth/totp-status/:userId",
  summary: "[BLUEPRINT_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  request: createRequest(
    validateTotpStatusSchema,
    "validateTotpStatusSchema",
    "get",
  ),
  responses: createStandardResponses(),
});

// POST /api/auth/passkey/signin-options
registry.registerPath({
  method: "post",
  path: "/api/auth/passkey/signin-options",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  responses: createStandardResponses(),
});

// POST /api/auth/get-totp
registry.registerPath({
  method: "post",
  path: "/api/auth/get-totp",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  responses: createStandardResponses(),
});

// GET /api/auth/method-change
registry.registerPath({
  method: "get",
  path: "/api/auth/method-change",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  responses: createStandardResponses(),
});

// POST /api/auth/refresh
registry.registerPath({
  method: "post",
  path: "/api/auth/refresh",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  responses: createStandardResponses(),
});

// POST /api/auth/logout
registry.registerPath({
  method: "post",
  path: "/api/auth/logout",
  summary: "[UNSPECIFIED]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Auth"],
  responses: createStandardResponses(),
});
