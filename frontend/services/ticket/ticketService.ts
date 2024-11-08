import axiosInstance from "@blueprint/frontend/utils/axiosInstance";

export const getTickets = async (
  pagenum: number,
  limit: string | undefined,
  searchQuery: string,
  searchQueryPerson: string,
  allocation: string,
  filter: string | string[],
  searchByDate: string[],
  searchByFollowUpDate: string[],
  ownerOnly: boolean
) => {
  return await axiosInstance.get(
    `/ticket/getTickets?page=${pagenum}&limit=${limit}&search=${searchQuery}&filter=${filter}&person=${searchQueryPerson}&allocation=${allocation}&searchByDate=${searchByDate}&searchByFollowUpDate=${searchByFollowUpDate}&ownerOnly=${ownerOnly}`
  );
};

export const getTicketById = async (id: string) => {
  return await axiosInstance.get(`/ticket/getTicket/${id}`);
};

export const getTicketMessagesById = async (
  pagenum: number,
  limit: string | undefined,
  id: string
) => {
  return await axiosInstance.get(
    `/ticket/getTicketMessages/${id}?page=${pagenum}&limit=${limit}`
  );
};

export const getTicketNotesById = async (
  pagenum: number,
  limit: string | undefined,
  id: string
) => {
  return await axiosInstance.get(
    `/ticket/getTicketNotes/${id}?page=${pagenum}&limit=${limit}`
  );
};

export const updateTicketStatus = async (id: string, status: string) => {
  return await axiosInstance.post(`/ticket/updateTicketStatus/${id}`, {
    status,
  });
};

export const updateFollowUpDate = async (id: string, followUpDate: string) => {
  return await axiosInstance.post(`/ticket/updateFollowUpDate/${id}`, {
    followUpDate,
  });
};

export const deleteTicketMessage = async (id: string) => {
  return await axiosInstance.delete(`/ticket/deleteTicketMessage/${id}`);
};

export const deleteTicketNote = async (id: string) => {
  return await axiosInstance.delete(`/ticket/deleteTicketNote/${id}`);
};

export const getTicketOwners = async (search: string) => {
  return await axiosInstance.get(
    `/ticket/ticketOwners?page=1&limit=10&search=${search}`
  );
};

export const assignTicketOwner = async (id: string, ownerId: string | null) => {
  return await axiosInstance.post(`/ticket/assignTicketOwner/${id}`, {
    ownerId,
  });
};

export const updateAnonUser = async (
  inputData: { [key: string]: any } | FormData
) => {
  return await axiosInstance.post(`/ticket/updateAnonUser`, inputData);
};

export const getTicketTimeKeepings = async (
  id: string,
  page: number,
  limit?: string
) => {
  return await axiosInstance.get(
    `/ticket/getTicketTimekeepings/${id}?page=${page}&limit=${limit}`
  );
};

export const deleteTicketTimekeeping = async (id: string) => {
  return await axiosInstance.delete(`/ticket/deleteTicketTimekeeping/${id}`);
};

export const updateTicketTimekeeping = async (id: string, data: any) => {
  return await axiosInstance.patch(`/ticket/updateTicketTimekeeping`, {
    id,
    payload: data,
  });
};

export const getTicketCategories = async (
  page: number,
  limit?: string,
  search?: string
) => {
  return await axiosInstance.get(
    `/ticket/getCategories?page=${page}&limit=${limit}&search=${search}`
  );
};

export const updateCategory = async (ticketId: string, categoryId: string) => {
  return await axiosInstance.post(`/ticket/updateCategory/${ticketId}`, {
    categoryId,
  });
};

export const getClassifications = async (
  classificationNumber: number,
  page: number,
  limit?: string,
  search?: string
) => {
  return await axiosInstance.get(
    `/ticket/getClassifications/${classificationNumber}?page=${page}&limit=${limit}&search=${search}`
  );
};

export const updateClassification = async (
  ticketId: string,
  classificationNumber: string,
  classificationId: string
) => {
  return await axiosInstance.post(`/ticket/updateClassification/${ticketId}`, {
    classificationId,
    classificationNumber,
  });
};
export const updateTicketCreator = async (
  id: string,
  upDatedCreatorId: string
) => {
  return await axiosInstance.patch(`/ticket/updateTicketCreator`, {
    id,
    upDatedCreatorId,
  });
};
export const updateTicketId = async (
  id: string,
  updateTicketIdName: string
) => {
  return await axiosInstance.patch(`/ticket/updateTicketId`, {
    id,
    updateTicketIdName,
  });
};

export const updateTickeTitle = async (id: string, newTicketTitle: string) => {
  return await axiosInstance.post(`/ticket/updateTicketTitle/${id}`, {
    newTicketTitle,
  });
};

export const getTicketStatsCount = async (
  ownerId: string,
  instantFetch: boolean
) => {
  return await axiosInstance.post(`/ticket/getTicketsCountByStatus`, {
    ownerId,
    instantFetch,
  });
};

export const deleteClassification = async (
  ticketId: string,
  classificationNumber: string
) => {
  return await axiosInstance.delete(
    `/ticket/deleteClassification/${ticketId}`,
    { data: { classificationNumber } }
  );
};
export const deleteCategory = async (ticketId: string) => {
  return await axiosInstance.delete(`/ticket/deleteCategory/${ticketId}`);
};

export const mergeTickets = async (
  sourceTicketId: string,
  destinationTicketId: string
): Promise<any> => {
  return await axiosInstance.post(`/ticket/merge`, {
    sourceTicketId,
    destinationTicketId,
  });
};

export const getTicketIdProperties = async (): Promise<any> => {
  return await axiosInstance.get(`/ticket/getTicketIdProperties`);
};

export const updateTicketIdProperty = async (
  ticketId: string,
  propertyId: string,
  propertyValue: string
): Promise<any> => {
  return await axiosInstance.patch(
    `/ticket/updateTicketIdProperty/${ticketId}`,
    { propertyId, propertyValue }
  );
};

export const deleteTicketIdProperty = async (
  ticketId: string,
  propertyId: string
): Promise<any> => {
  return await axiosInstance.delete(
    `/ticket/deleteTicketIdProperty/${ticketId}`,
    { data: { propertyId } }
  );
};

//this for fetching all idfield value
export const getAllIdPropertyValues = async (): Promise<any> => {
  return await axiosInstance.get(
    `/ticket/getAllIdPropertyValues`
  );
};

interface TimeEvaluationParams {
  propertyIds?: { index: number; value?: string }[];
  category?: string;
  searchPersons?: string[]; // Array of user IDs (creatorId, deviatedCreatorId, ownerId)
  duration?: string; // Duration filter, e.g., "<1h", ">1h", "upto 5h"
  searchByDate?: string; // Date range in the format "startDate,endDate"
}

export const getAllTimeEvaluation = async (params: TimeEvaluationParams) => {
  try {
    const response = await axiosInstance.get("/ticket/getAllTimeEvaluation", {
      params: {
        propertyIds: JSON.stringify(params.propertyIds || []),
        category: params.category,
        searchPersons: JSON.stringify(params.searchPersons || []),
        duration: params.duration,
        searchByDate: params.searchByDate,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching time evaluation data:", error);
    throw error;
  }
};