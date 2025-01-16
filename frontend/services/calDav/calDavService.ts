import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import { CalDavPayload, IAppointment, SchedulingSetting, UpdateAppointmentBookingPayload } from "@blueprint/shared/interfaces/calDavInterface"

/**
 * Saves the scheduling settings for a user.
 * 
 * @param {SchedulingSetting} payload - The scheduling settings to save.
 * @returns {Promise} The axios response promise.
 */
export const saveSchedulingSettingsService = async (payload: SchedulingSetting) => {
    return await axiosInstance.post("/calDav/saveSchedulingSettings", payload);
}

/**
 * Creates a new calendar event.
 * 
 * @param {CalDavPayload} payload - The payload containing the event details to create.
 * @returns {Promise} The axios response promise.
 */
export const createNewEventService = async (payload: CalDavPayload) => {
    return await axiosInstance.post("/calDav/createNewEvent", payload);
}

/**
 * Retrieves all calendar events created by a user.
 * 
 * @param {string} creatorId - The ID of the creator (user).
 * @param {number} [pagenum=1] - The page number for pagination (optional).
 * @param {string} [limit="10"] - The number of items per page (optional).
 * @returns {Promise} The axios response promise containing a list of events.
 */
export const getAllCalDavsByCreatorService = async (creatorId: string, pagenum?: number, limit?: string | undefined) => {
    return await axiosInstance.get(`/calDav/getEvents/creator/${creatorId}?page=${pagenum ? pagenum : ""}&limit=${limit ? limit : ""}`);
}

/**
 * Retrieves a specific calendar event by its ID.
 * 
 * @param {string | string[]} calDavId - The ID of the calendar event.
 * @returns {Promise} The axios response promise containing the event data.
 */
export const getCalDavByIdService = async (calDavId: string | string[]) => {
    return await axiosInstance.get(`/calDav/getEvent/${calDavId}`);
}

/**
 * Updates an existing calendar event.
 * 
 * @param {string | string[] | undefined} calDavId - The ID of the event to update.
 * @param {CalDavPayload} payload - The new event data to update.
 * @returns {Promise} The axios response promise.
 */
export const updateCalDavService = async (calDavId: string | string[] | undefined, payload: CalDavPayload) => {
    return await axiosInstance.post(`/calDav/updateEvent/${calDavId}`, payload);
}

/**
 * Deletes a specific calendar event.
 * 
 * @param {string | string[] | null} calDavId - The ID of the event to delete.
 * @returns {Promise} The axios response promise.
 */
export const deleteCalDavService = async (calDavId: string | string[] | null) => {
    return await axiosInstance.delete(`/calDav/deleteEvent/${calDavId}`);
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
    return await axiosInstance.post(`/calDav/availabilty/${userId}`, payload);
}

/**
 * Creates an appointment booking.
 * 
 * @param {Object} payload - The payload containing appointment details.
 * @param {string} payload.serviceId - The ID of the service for the appointment.
 * @param {Date | null} payload.date - The date of the appointment.
 * @returns {Promise} The axios response promise.
 */
export const createAppointmentBookingService = async (payload: { serviceId: string, date: Date | null }) => {
    return await axiosInstance.post(`/calDav/createAppointmentBooking`, payload);
}

/**
 * Retrieves available slots for a specific date.
 * 
 * @param {Object} payload - The payload containing the service ID and date.
 * @param {string} payload.serviceId - The ID of the service to check availability for.
 * @param {Date | null} payload.date - The date to retrieve available slots for.
 * @returns {Promise} The axios response promise containing available slots.
 */
export const getAvailableSlotsByDateService = async (payload: { serviceId: string, date: Date | null }) => {
    return await axiosInstance.post(`/calDav/getAvailableSlotsByDate`, payload);
}

/**
 * Retrieves booking data using a token.
 * 
 * @param {string} token - The booking token to fetch associated data.
 * @returns {Promise} The axios response promise containing booking data.
 */
export const getBookingDataByTokenService = async (token: string) => {
    return await axiosInstance.get(`/calDav/getBookingDataByToken/${token}`);
}

/**
 * Updates an existing appointment booking.
 * 
 * @param {UpdateAppointmentBookingPayload} payload - The new data to update the appointment with.
 * @returns {Promise} The axios response promise.
 */
export const updateAppointmentBookingService = async (payload: UpdateAppointmentBookingPayload) => {
    return await axiosInstance.put(`/calDav/updateAppointmentBooking`, payload);
}

/**
 * Deletes an appointment booking using a token.
 * 
 * @param {string} token - The token identifying the appointment to delete.
 * @returns {Promise} The axios response promise.
 */
export const deleteAppointmentBookingService = async (token: string) => {
    return await axiosInstance.delete(`/calDav/deleteAppointmentBooking/${token}`);
}

/**
 * Retrieves all bookings made by a user within a specified date range.
 * 
 * @param {string} creatorId - The ID of the user who created the bookings.
 * @param {string} startDate - The start date of the date range (in ISO format).
 * @param {string} endDate - The end date of the date range (in ISO format).
 * @returns {Promise} The axios response promise containing the list of bookings.
 */
export const getAllBookingsByUserService = async (creatorId: string, startDate: string, endDate: string) => {
    return await axiosInstance.get(`/calDav/getAllBookingsByUser/${creatorId}?startDate=${startDate}&endDate=${endDate}`);
};

/**
 * Updates the scheduling for a user.
 * 
 * @param {Object} payload - The payload object containing scheduling details.
 * @param {string} payload.id - The ID of the scheduling record to update.
 * @param {string} payload.startTime - The new start time for the scheduling.
 * @param {string} payload.endTime - The new end time for the scheduling.
 * @param {string[]} payload.services - The list of services to update for the scheduling.
 * 
 * @returns {Promise} A promise that resolves with the response from the API.
 */
export const updateUserSchedulingService = async (payload: { id: string, startTime: string, endTime: string, services: string[] }) => {
    return await axiosInstance.post(`/calDav/updateUserScheduling`, payload);
}

/**
 * Deletes the user scheduling record by its ID.
 * 
 * @param {string} id - The ID of the scheduling record to delete.
 * 
 * @returns {Promise} A promise that resolves with the response from the API.
 */
export const deleteUserSchedulingService = async (id: string) => {
    return await axiosInstance.delete(`/calDav/deleteUserScheduling/${id}`);
}