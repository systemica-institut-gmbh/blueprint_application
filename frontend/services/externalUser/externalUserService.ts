import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import { IExternalUser } from "@blueprint/shared/interfaces/externalUserInterface"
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
 * Creates a new user.
 * 
 * This function sends a POST request to the `/externalUser/createNewUser` endpoint
 * with the user's data to create a new user in the system.
 *
 * @param {IExternalUser} payload - The user's details.
 * @returns {Promise} The axios response promise containing the status of the new user creation.
 */
export const createNewUserService = async (payload: IExternalUser) => {
    return await axiosInstance.post(`/externalUser/createNewUser`, payload);
}