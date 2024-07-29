import { UserSettingValues } from "@main/shared/interfaces/userInterface";
import axiosInstance from "utils/axiosInstance";

/**
 * Updates user details with the provided payload.
 *
 * @param {UserSettingValues} payload - The user settings to be updated.
 * @returns {Promise<any>} - The response from the server.
 */
export const updateUserDetailsService = async (payload: UserSettingValues) => {
  return await axiosInstance.post("/user/updateUserDetails", payload);
};
