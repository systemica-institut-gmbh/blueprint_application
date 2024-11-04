import { Request } from "express";
import Joi from "joi";

export const resetPasswordEmailValidation = (req: Request) => {
  const fields = Joi.object({
    newPassword:  Joi.string().required(),
  });

  const { error } = fields.validate(req.body);
  return error;
}