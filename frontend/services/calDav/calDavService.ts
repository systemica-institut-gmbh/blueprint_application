import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import { CalDavEventPayload, SchedulingSettings } from "@blueprint/shared/interfaces/calDavEventInterface"

/**
 * Saves the scheduling settings for a user.
 * 
 * @param {SchedulingSettings} payload - The scheduling settings to save.
 * @returns {Promise} The axios response promise.
 */
export const saveSchedulingSettingsService = async (payload: SchedulingSettings) => {
    return await axiosInstance.post("/calDavEvent/saveSchedulingSettings", payload);
}

/**
 * Creates a new calendar event.
 * 
 * @param {CalDavEventPayload} payload - The payload containing the event details to create.
 * @returns {Promise} The axios response promise.
 */
export const createNewEventService = async (payload: CalDavEventPayload) => {
    return await axiosInstance.post("/calDavEvent/createNewEvent", payload);
}

/**
 * Retrieves all calendar events created by a user.
 * 
 * @param {string} creatorId - The ID of the creator (user).
 * @param {number} [pagenum=1] - The page number for pagination (optional).
 * @param {string} [limit="10"] - The number of items per page (optional).
 * @returns {Promise} The axios response promise containing a list of events.
 */
export const getAllCalDavEventsByCreatorService = async (creatorId: string, pagenum?: number, limit?: string | undefined) => {
    return await axiosInstance.get(`/calDavEvent/getEvents/creator/${creatorId}?page=${pagenum ? pagenum : ""}&limit=${limit ? limit : ""}`);
}

/**
 * Retrieves a specific calendar event by its ID.
 * 
 * @param {string | string[]} calDavEventId - The ID of the calendar event.
 * @returns {Promise} The axios response promise containing the event data.
 */
export const getCalDavEventByIdService = async (calDavEventId: string | string[]) => {
    return await axiosInstance.get(`/calDavEvent/getEvent/${calDavEventId}`);
}

/**
 * Updates an existing calendar event.
 * 
 * @param {string | string[] | undefined} calDavEventId - The ID of the event to update.
 * @param {CalDavEventPayload} payload - The new event data to update.
 * @returns {Promise} The axios response promise.
 */
export const updateCalDavEventService = async (calDavEventId: string | string[] | undefined, payload: CalDavEventPayload) => {
    return await axiosInstance.post(`/calDavEvent/updateEvent/${calDavEventId}`, payload);
}

/**
 * Deletes a specific calendar event.
 * 
 * @param {string | string[] | null} calDavEventId - The ID of the event to delete.
 * @returns {Promise} The axios response promise.
 */
export const deleteCalDavEventService = async (calDavEventId: string | string[] | null) => {
    return await axiosInstance.delete(`/calDavEvent/deleteEvent/${calDavEventId}`);
}

/**
 * Creates a new availability slot for a user.
 * 
 * @param {string} userId - The ID of the user.
 * @param {Object} payload - The payload containing the new availability data.
 * @param {Object} payload.newAvailability - The new availability to create.
 * @param {string} payload.newAvailability.day - The day of the week for the availability.
 * @param {string} payload.newAvailability.startTime - The start time of the availability.
 * @param {string} payload.newAvailability.endTime - The end time of the availability.
 * @param {string[]} payload.newAvailability.services - The list of service IDs associated with the availability.
 * @returns {Promise} The axios response promise.
 */
export const createAvailabilityService = async (userId: string, payload: {
    newAvailability: {
        day: string;
        startTime: string;
        endTime: string;
        services: string[];
    }
}) => {
    return await axiosInstance.post(`/calDavEvent/availabilty/${userId}`, payload);
}