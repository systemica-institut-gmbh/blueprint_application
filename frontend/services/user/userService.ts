import axiosInstance from "@blueprint/frontend/utils/axiosInstance";

/**
 * Fetches an item by its ID.
 * @param payload - The payload containing the ID.
 * @param payload.id - The ID of the item to fetch.
 * @returns The response from the API call.
 */
export const getByIdService = async (payload: { id: string | string[] | undefined }) => {
  return await axiosInstance.post(`/user/getById`, payload);
};

export const getAllUserAndAnonUsers = async () => {
  return await axiosInstance.get(`/user/get-users-and-anonusers`);
};

export const updateUserNote = async (id: string, note: string) => {
  return await axiosInstance.patch(`/user/updateUserNote`, { id, note });
};
