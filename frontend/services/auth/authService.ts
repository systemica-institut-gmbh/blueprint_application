import axiosInstance from "utils/axiosInstance";

/**
 * Resets the password for a user.
 * @param payload - The payload containing ID and new password.
 * @param payload.id - The ID of the user whose password is being reset. Can be a string or an array of strings, or undefined.
 * @param payload.newPassword - The new password to set.
 * @returns The response from the API call.
 */
export const resetPasswordService = async (payload: { id: string | string[] | undefined; newPassword: string }) =>
  await axiosInstance.put("/password/resetPassword", payload);

/**
 * Sends a forgot password request.
 * @param payload - The payload containing the user's email.
 * @param payload.email - The email of the user requesting a password reset. Can be a string or a number.
 * @returns The response from the API call.
 */
export const forgotPasswordService = async (payload: { email: string | number }) => {
  return await axiosInstance.post("/password/forgotPassword", payload);
};

/**
 * Authenticates a user by their email and password.
 * @param payload - The payload containing email and password.
 * @param payload.email - The email of the user trying to log in. Can be a string or a number.
 * @param payload.password - The password of the user. Can be a string or a number.
 * @returns The response from the API call.
 */
export const loginService = async (payload: { email: string | number; password: string | number }) => {
  return await axiosInstance.post("/auth/login", payload);
};

/**
 * Registers a new user.
 * @param payload - The payload containing email and password for registration.
 * @param payload.email - The email of the new user. Can be a string or a number.
 * @param payload.password - The password for the new user. Can be a string or a number.
 * @returns The response from the API call.
 */
export const registerService = async (payload: { email: string | number; password: string | number }) => {
  return await axiosInstance.post("/auth/register", payload);
};

/**
 * Validates a One-Time Password (OTP) for login or other purposes.
 * @param payload - The payload containing ID, OTP, and a flag indicating if the OTP is for login.
 * @param payload.id - The ID of the user or entity for which the OTP is being validated.
 * @param payload.otp - The OTP to validate.
 * @param payload.isLogin - A boolean indicating if the OTP validation is for login.
 * @returns The response from the API call.
 */
export const validateOtpService = async (payload: { id: string; otp: string; isLogin: boolean }) => {
  return await axiosInstance.post("/totp/validateOtp", payload);
};

/**
 * Disables Two-Factor Authentication (2FA) for a user.
 * @param payload - The payload containing ID, status, and OTP information.
 * @param payload.id - The ID of the user for whom 2FA is being disabled.
 * @param payload.status - The status to set for 2FA (e.g., true to disable).
 * @param payload.otp - The OTP for verification, which can be a boolean or string.
 * @returns The response from the API call.
 */
export const disable2FAService = async (payload: { id: string; status: boolean; otp: boolean | string }) => {
  return await axiosInstance.post("/totp/disable2FA", payload);
};
