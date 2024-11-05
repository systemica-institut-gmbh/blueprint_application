import { Request, Response } from "express";
import { resetPasswordEmailValidation } from "@blueprint/tasks/api/validation/passwordValidation";
import { responseHandler } from "@blueprint/shared/utils";
import { forgotPasswordSendEmail, resetPasswordSendEmail } from "@blueprint/tasks/api/schedulers/passwordTaskScheduler";

/**
 * Send an email for forgot password.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const scheduleForgotPasswordEmail = async (req: Request, res: Response): Promise<void> => {
  // Call forgotPasswordSendEmail via responseHandler
  await responseHandler(res, forgotPasswordSendEmail, false, req.user?.email);
};

/**
 * Send an email for reset password.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const scheduleResetPasswordEmail = async (req: Request, res: Response): Promise<void> => {
  // Extract user input from request body
  const { newPassword } = req.body || {};

  // Validate user input
  const validationError = await resetPasswordEmailValidation(req);
  const error = validationError ? true : false;
  // Call resetPasswordSendEmail via responseHandler
  await responseHandler(res, resetPasswordSendEmail, error, req.user?.email, newPassword);
};
