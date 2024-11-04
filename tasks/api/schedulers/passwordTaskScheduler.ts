import { bullMQ } from "@blueprint/shared/config";
import { queueNames } from "@blueprint/shared/constants";

const { name, jobs } = queueNames.email;

/**
 * forgot password email scheduler
 * @param email
 * @param data
 * @returns {Promise<void>}
 */
export const forgotPasswordSendEmail = async (email: string): Promise<void> => {
  const queue = bullMQ.getQueue(name);
  await queue.add(
    jobs.forgotPassword,
    {
      email,
    },
    bullMQ.defaultOptions
  );
};

/**
 * reset password email scheduler
 * @param email
 * @param data
 * @returns {Promise<void>}
 */
export const resetPasswordSendEmail = async (email: string, newPassword: string): Promise<void> => {
  const queue = bullMQ.getQueue(name);
  await queue.add(
    jobs.resetPassword,
    {
      email,
      newPassword,
    },
    bullMQ.defaultOptions
  );
};
