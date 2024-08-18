import axiosInstance from "@blueprint/frontend/utils/axiosInstance";

export const getTickets = async (
  pagenum: number,
  limit: string | undefined,
  searchQuery: string
) => {
  return await axiosInstance.get(
    `/ticket/getTickets?page=${pagenum}&limit=${limit}&search=${searchQuery}`
  );
};


export const getTicketById = async (id: string) => {
  return await axiosInstance.get(`/ticket/getTicket/${id}`);
}

export const getTicketMessagesById = async (
  pagenum: number,
  limit: string | undefined,
  id: string
) => {
  return await axiosInstance.get(`/ticket/getTicketMessages/${id}?page=${pagenum}&limit=${limit}`);
}

export const getTicketNotesById = async (
  pagenum: number,
  limit: string | undefined,
  id: string
) => {
  return await axiosInstance.get(`/ticket/getTicketNotes/${id}?page=${pagenum}&limit=${limit}`);
}

export const updateTicketStatus = async (id: string, status: string) => {
  return await axiosInstance.post(`/ticket/updateTicketStatus/${id}`, { status });
}

export const updateFollowUpDate = async (id: string, followUpDate: string) => {
  return await axiosInstance.post(`/ticket/updateFollowUpDate/${id}`, { followUpDate });
}

export const deleteTicketMessage = async (id: string) => {
  return await axiosInstance.delete(`/ticket/deleteTicketMessage/${id}`);
}

export const deleteTicketNote = async (id: string) => {
  return await axiosInstance.delete(`/ticket/deleteTicketNote/${id}`);
}

export const getTicketOwners = async (search: string) => {
  return await axiosInstance.get(`/ticket/ticketOwners?page=1&limit=10&search=${search}`);
}

export const assignTicketOwner = async (id: string, ownerId: string) => {
  return await axiosInstance.post(`/ticket/assignTicketOwner/${id}`, { ownerId });
}

export const updateAnonUser = async (inputData: {[key: string] : any} | FormData) => {
  return await axiosInstance.post(`/ticket/updateAnonUser`, inputData);
}