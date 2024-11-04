import { Request } from "express";
import Joi from "joi";

export const paymentValidation = (req: Request) => {
  const fields = Joi.object({
    email: Joi.string().required(),
    iban: Joi.string().required(),
  });

  const { error } = fields.validate(req.body);
  return error;
};

export const  cancelSubscriptionValidation = (req: Request) => {
  const fields = Joi.object({
    subscriptionId: Joi.string().required().not('null', ''),
  });
  const { error } = fields.validate(req.body);
  return error;
}

export const  scheduleCyclicJobValidation = (req: Request) => {
  const fields = Joi.object({
    data: Joi.object({
      queueName: Joi.string().required().not('null', ''),
      jobName: Joi.string().required().not('null', ''),
      jobId: Joi.string().required(),
      repeatEvery: Joi.number().required(),
    }).required()
  });
  const { error } = fields.validate(req.body);
  return error;
}