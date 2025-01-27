import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import { IExternalUser } from "@blueprint/shared/interfaces/externalUserInterface";
import { Types } from "mongoose";

/**
 * Retrieves the cipher based on user details.
 * 
 * This function sends a POST request to the `/externalUser/getCipher` endpoint
 * with the user's first name, last name, and date of birth as payload to 
 * retrieve the cipher associated with the user.
 *
 * @param {Object} payload - The payload containing user details.
 * @param {string} payload.firstName - The first name of the user.
 * @param {string} payload.lastName - The last name of the user.
 * @param {string} payload.dob - The date of birth of the user in YYYY-MM-DD format.
 * @returns {Promise} The axios response promise containing the cipher.
 */
export const getCipherService = async (payload: { firstName: string, lastName: string, dob: string }) => {
    return await axiosInstance.post(`/externalUser/getCipher`, payload);
}

/**
 * Retrieves the data associated with the cipher.
 * 
 * This function sends a POST request to the `/externalUser/getDataByCipher` endpoint
 * with the user's ID and the cipher to retrieve the associated user data.
 *
 * @param {Object} payload - The payload containing user ID and cipher.
 * @param {Types.ObjectId | string} payload.userId - The unique ID of the user (can be a string or ObjectId).
 * @param {string} payload.cipher - The cipher to search for the user data.
 * @returns {Promise} The axios response promise containing the user data.
 */
export const getDataByCipherService = async (payload: { userId: Types.ObjectId | string, cipher: string }) => {
    return await axiosInstance.post(`/externalUser/getDataByCipher`, payload);
}

/**
 * Retrieves all external users associated with a given user.
 * 
 * This function sends a GET request to the `/externalUser/getAllExternalUser/{userId}` endpoint
 * with various query parameters to filter and paginate the results.
 *
 * @param {Object} params - The parameters for retrieving external users.
 * @param {string} params.userId - The unique ID of the user requesting the data.
 * @param {number} [params.pagenum] - The page number for pagination.
 * @param {string} [params.limit] - The limit on the number of results per page.
 * @param {string} [params.search] - The search query for filtering users.
 * @param {string} [params.activeStatus] - The active status of the users (e.g., "active", "inactive").
 * @param {boolean} [params.isScheduled] - The scheduled status filter for the users.
 * @returns {Promise} The axios response promise containing the list of external users.
 */
export const getAllExternalUserService = async ({
    userId,
    pagenum,
    limit,
    search,
    activeStatus,
    isScheduled,
}: {
    userId: string;
    pagenum?: number;
    limit?: string;
    search?: string;
    activeStatus?: string;
    isScheduled?: boolean | null;
}) => {
    const params = {
        page: pagenum || undefined,
        limit: limit || undefined,
        search: search || undefined,
        activeStatus: activeStatus || undefined,
        isScheduled: isScheduled !== null ? isScheduled : undefined,
    };

    return await axiosInstance.get(`/externalUser/getAllExternalUser/${userId}`, { params });
};

/**
 * Creates a new external user.
 * 
 * This function sends a POST request to the `/externalUser/createNewUser` endpoint
 * with the details of the new external user to be created.
 *
 * @param {IExternalUser} payload - The payload containing the new user's details.
 * @returns {Promise} The axios response promise indicating the success or failure of the operation.
 */
export const createNewUserService = async (payload: IExternalUser) => {
    return await axiosInstance.post(`/externalUser/createNewUser`, payload);
}

/**
 * Retrieves the external user data by user ID.
 * 
 * This function sends a GET request to the `/externalUser/getExternalByUserId/{userId}` endpoint
 * to retrieve the details of an external user by their unique user ID.
 *
 * @param {string} userId - The unique ID of the external user.
 * @returns {Promise} The axios response promise containing the external user data.
 */
export const getExternalByUserIdService = async (userId: string) => {
    return await axiosInstance.get(`/externalUser/getExternalByUserId/${userId}`);
}

/**
 * Deletes external users by their unique user IDs.
 * 
 * This function sends a DELETE request to the `/externalUser/deleteUsers/` endpoint
 * with a list of user IDs to delete the associated external users.
 *
 * @param {string[] | null} userIds - The array of user IDs to be deleted.
 * @returns {Promise} The axios response promise indicating the success or failure of the operation.
 */
export const deleteExternalUsersService = async (userIds: string[] | null) => {
    return await axiosInstance.delete(`/externalUser/deleteUsers/`, { data: { userIds: userIds } });
}

/**
 * Changes the status of external users by their unique user IDs.
 * 
 * This function sends a POST request to the `/externalUser/changeStatusById` endpoint
 * to change the status (e.g., "active", "inactive") of external users based on their IDs.
 *
 * @param {Object} payload - The payload containing the status and user IDs.
 * @param {string} payload.status - The new status to assign to the users.
 * @param {string[]} payload.userIds - The list of user IDs to update the status for.
 * @returns {Promise} The axios response promise indicating the success or failure of the operation.
 */
export const changeStatusByIdService = async (payload: { status: string, userIds: string[] }) => {
    return await axiosInstance.post(`/externalUser/changeStatusById`, payload);
}

/**
 * Updates an existing external user's details by user ID.
 * 
 * This function sends a PUT request to the `/externalUser/updateUserById` endpoint
 * with the updated user details to modify an existing external user's information.
 *
 * @param {Object} payload - The updated details of the external user.
 * @param {Types.ObjectId} payload.userId - The unique ID of the user to be updated.
 * @param {string} payload.email - The updated email of the user.
 * @param {string} payload.firstName - The updated first name of the user.
 * @param {string} payload.lastName - The updated last name of the user.
 * @param {string} payload.tel - The updated telephone number of the user.
 * @param {string} payload.streetHouseAddress - The updated street and house address of the user.
 * @param {string} payload.postalCode - The updated postal code of the user.
 * @param {string} payload.place - The updated place of residence of the user.
 * @param {string} payload.country - The updated country of the user.
 * @param {Date} payload.dob - The updated date of birth of the user.
 * @returns {Promise} The axios response promise indicating the success or failure of the operation.
 */
export const updateUserByIdService = async (payload: {
    userId: Types.ObjectId;
    email: string,
    firstName: string,
    lastName: string,
    tel: string,
    streetHouseAddress: string,
    postalCode: string,
    place: string,
    country: string,
    dob: Date,
}) => {
    return await axiosInstance.put(`/externalUser/updateUserById`, payload);
}