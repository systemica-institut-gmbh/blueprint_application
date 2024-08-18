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