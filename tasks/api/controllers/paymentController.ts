import { Request, Response } from "express";
import { responseHandler } from "@blueprint/shared/utils";
import { cancelSubscriptionValidation, scheduleCyclicJobValidation } from "@blueprint/tasks/api/validation/paymentValidation";
import {
  adHocPayment,
  subscriptionPayment,
  mandateCreated,
  cancelSubscriptionPayment,
  paymentCreated,
  createCyclicJob,
  mandateExpired,
} from "@blueprint/tasks/api/schedulers/paymentTaskScheduler";

type GocardlessEvent = {
  id: string;
  created_at: string;
  resource_type: string;
  action: string;
  links: {
    billing_request: string;
    mandate_request: string;
    mandate: string;
    payment: string;
  };
};

/**
 * Handles mandate webhook events
 * @param {GocardlessEvent} event - The event emitted by gocardless.
 * @returns {Promise<void>}
 */
const handleMandateEvents = async (event: GocardlessEvent) => {
  switch (event.action) {
    case "created":
      await mandateCreated(event.links?.mandate);
      break;
    case "resubmission_requested":
      await mandateExpired(event.links?.mandate);
      break;
    default:
      console.log("No event found", event);
  }
};

/**
 * Handles payment webhook events
 * @param {GocardlessEvent} event - The event emitted by gocardless.
 * @returns {Promise<void>}
 */
const handlePaymentEvents = async (event: GocardlessEvent) => {
  switch (event.action) {
    case "created":
      await paymentCreated(event.links?.payment!);
      break;
  }
};

/**
 * Schedule ad-hoc payment.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const scheduleAdHocPayment = async (req: Request, res: Response) => {
  // Call adHocPayment via responseHandler
  await responseHandler(res, adHocPayment, false, req.user?.userId);
};

/**
 * Schedule subscription payment.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const scheduleSubscriptionPayment = async (req: Request, res: Response) => {
  // Call subscriptionPayment via responseHandler
  await responseHandler(res, subscriptionPayment, false, req.user?.userId);
};

/**
 * Schedule cancel subscription payment.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const scheduleCancelSubscriptionPayment = async (req: Request, res: Response) => {
  // Call cancelSubscriptionPayment via responseHandler
  const validationError = await cancelSubscriptionValidation(req);
  const error = validationError ? true : false;
  await responseHandler(res, cancelSubscriptionPayment, error, req.body.subscriptionId);
};

/**
 * Schedule subscription payment.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const scheduleWebhookEvents = async (req: Request, res: Response) => {
  try {
    const events: GocardlessEvent[] = req.body.events || [];
    const eventPremisses = events.map(async (event) => {
      switch (event.resource_type) {
        case "mandates":
          await handleMandateEvents(event);
          break;
        case "payments":
          await handlePaymentEvents(event);
          break;
        default:
          console.log(event.resource_type);
      }
    });

    await Promise.all(eventPremisses);
    await responseHandler(res, () => {}, false);
  } catch (error: any) {
    await responseHandler(res, () => {}, true, error.message);
  }
};

/**
 * Schedule cyclic job
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>}
 */
export const scheduleCyclicJob = async (req: Request, res: Response) => {
  // Call createCyclicJob via responseHandler
  const validationError = scheduleCyclicJobValidation(req);
  const error = validationError ? true : false;
  await responseHandler(res, createCyclicJob, error, req.body.data);
};
