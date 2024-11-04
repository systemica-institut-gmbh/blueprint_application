import { bullMQ } from "@blueprint/shared/config";
import { queueNames } from "@blueprint/shared/constants";
const { name, jobs } = queueNames.payment;

/**
 * Set ad-hoc payment scheduler
 * @param {string} userId
 * @returns {Promise<void>}
 */
export const adHocPayment = async (userId: string): Promise<void> => {
  const queue = bullMQ.getQueue(name);
  await queue.add(
    jobs.adHoc,
    {
      userId,
    },
    bullMQ.defaultOptions
  );
};

/**
 * Set subscription payment scheduler
 * @param userId
 * @returns {Promise<void>}
 */
export const subscriptionPayment = async (userId: string): Promise<void> => {
  const queue = bullMQ.getQueue(name);
  await queue.add(
    jobs.subscription,
    {
      userId,
    },
    bullMQ.defaultOptions
  );
};

/**
 * Set cancel subscription scheduler
 * @param {string} subscriptionId - Subscription ID to be canceled.
 * @returns {Promise<void>}
 */
export const cancelSubscriptionPayment = async (subscriptionId: string): Promise<void> => {
  const queue = bullMQ.getQueue(name);
  await queue.add(
    jobs.cancelSubscription,
    {
      subscriptionId,
    },
    bullMQ.defaultOptions
  );
};

/**
 * Set mandate scheduler
 * @param mandateId - The mandate ID
 * @returns {Promise<void>}
 */
export const mandateCreated = async (mandateId: string): Promise<void> => {
  const queue = bullMQ.getQueue(name);
  await queue.add(jobs.mandateCreated, {
    mandateId,
  });
};
export const mandateExpired = async (mandateId: string): Promise<void> => {
  const queue = bullMQ.getQueue(name);
  await queue.add(jobs.mandateExpired, {
    mandateId,
  });
};

/**
 * Save payment Detail scheduler
 * @param paymentId - PaymentId
 * @returns {Promise<void>}
 */
export const paymentCreated = async (paymentId: string): Promise<void> => {
  const queue = bullMQ.getQueue(name);
  await queue.add(
    jobs.paymentCreated,
    {
      paymentId,
    },
    bullMQ.defaultOptions
  );
};

/**
 * Create cyclic job.
 * @param {Object} data - Data to create cyclic job.
 * @returns {Promise<void>}
 */
export const createCyclicJob = async <T>(data: { queueName: string; jobName: string; jobId: string; repeatEvery: number; params: T }): Promise<void> => {
  const { queueName, jobName, jobId, repeatEvery, params } = data;
  await bullMQ.createCyclicJob(queueName, jobName, jobId, params, repeatEvery);
};
