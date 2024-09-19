import { KitItem, PageJsonItem, PageSettingValues, UpdateSettingsParams } from "@shared/interfaces/cmsInterface";
import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import axios from "axios";

/**
 * Fetches a paginated list of items from the CMS.
 * @param pagenum - The page number to retrieve.
 * @param limit - The number of items per page. Can be undefined.
 * @param searchQuery - The search query string to filter results.
 * @returns The response from the API call.
 */
export const getAllService = async (pagenum: number, limit: string | undefined, type: string, searchQuery: string) => {
  return await axiosInstance.get(`/cms/getAll?page=${pagenum}&limit=${limit}&type=${type}&search=${searchQuery.trim()}`);
};

/**
 * Fetches items by page type and kit.
 * @param payload - The payload containing kit and pageType.
 * @param payload.kit - The kit number to filter by.
 * @param payload.pageType - The page type to filter by.
 * @returns The response from the API call.
 */
export const getAllByPageTypeService = async (payload: { kit: number; pageType: number }) => await axiosInstance.post(`/cms/getAllByPageType`, payload);

/**
 * Fetches an item by its URL text.
 * @param fromData - The payload containing urlTxt.
 * @param fromData.urlTxt - The URL text to search for.
 * @returns The response from the API call.
 */
export const getByUrlTxtService = async (fromData: { urlTxt: string | string[] }) => {
  return await axiosInstance.post(`/cms/getByUrlTxt`, fromData);
};

/**
 * Fetches an item by its ID.
 * @param payload - The payload containing the ID.
 * @param payload.id - The ID of the item to fetch.
 * @returns The response from the API call.
 */
export const getByIdService = async (payload: { id: string | string[] | undefined }) => {
  return await axiosInstance.post(`/cms/getById`, payload);
};

/**
 * Checks if a page with the given URL text and ID exists.
 * @param payload - The payload containing URL text and ID.
 * @param payload.urlTxt - The URL text to check.
 * @param payload.id - The ID of the item to check. Can be undefined.
 * @returns The response from the API call.
 */
export const checkPageExistService = async (payload: { urlTxt: string; id: string | undefined }) => {
  return await axiosInstance.post(`/cms/checkPageExist`, payload);
};

/**
 * Uploads a file to the server.
 * @param payload - The FormData object containing the file data.
 * @param payload.path - The path where the file will be saved.
 * @param payload.filename - The name of the file to be saved.
 * @param payload.file - The file to be uploaded.
 * @returns The response from the API call.
 */
export const saveFileService = async (payload: FormData) => {
  return await axiosInstance.post(`/cms/saveFile`, payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

/**
 * Updates settings with the provided data.
 * @param payload - The payload containing settings to be updated.
 * @returns The response from the API call.
 */
export const updateSettingsService = async (payload: UpdateSettingsParams) => {
  return await axiosInstance.post("/cms/updateSettings", payload);
};

/**
 * Updates a kit with the specified ID and data.
 * @param payload - The payload containing ID and kit data.
 * @param payload.id - The ID of the item to be updated.
 * @param payload.kit - The new kit data.
 * @returns The response from the API call.
 */
export const updateKitService = async (payload: { id: string | string[]; kit: string }) => {
  return await axiosInstance.post("/cms/updateKit", payload);
};

/**
 * Deletes a file from the server.
 * @param payload - The payload containing file details.
 * @param payload.data - The data object with path and filename.
 * @param payload.data.path - The path of the file to be deleted.
 * @param payload.data.filename - The name of the file to be deleted.
 * @returns The response from the API call.
 */
export const deleteFileService = async (payload: { data: { path: string; filename: string } }) => {
  return await axiosInstance.delete(`/cms/deleteFile`, { data: payload });
};

/**
 * Saves settings with the provided data.
 * @param payload - The payload containing settings to be saved.
 * @returns The response from the API call.
 */
export const saveService = async (payload: PageSettingValues) => {
  return await axiosInstance.post("/cms/save", payload);
};

/**
 * Deletes an item by its ID.
 * @param deleteId - The ID of the item to be deleted. Can be null.
 * @returns The response from the API call.
 */
export const deleteByIdService = async (deleteId: string | null) => {
  return await axiosInstance.delete(`/cms/deleteById`, { data: { id: deleteId } });
};

/**
 * Retrive home page
 * @returns The response from the API call.
 */
export const getHomePageService = async () => {
  return await axiosInstance.post("/cms/getHomePage");
};

export const fetchPageData = async (id: string) => {
  try {
    const response = await axios.post(process.env.NEXT_PUBLIC_API_URL + `/cms/getByUrlTxt`, { urlTxt: id });
    console.log("API Response:", response.data); // Log the full response data
    const responseData = response.data.data;

    if (!responseData) {
      throw new Error("No data received from the API");
    }

    let kit: PageJsonItem[] = [];
    if (Array.isArray(responseData?.kit)) {
      kit = responseData.kit.map(({ componentName, componentArr, componentObj }: KitItem) => ({
        component: componentName,
        componentArr: componentArr ? JSON.parse(componentArr) : null,
        componentObj: componentObj ? JSON.parse(componentObj) : null,
      }));
    }

    const metaPicture = responseData?.picture ? `data${responseData.picture.split(":data")[1]}` : "";

    return {
      pageJson: kit,
      pageSettings: responseData,
      metaPicture,
    };
  } catch (error) {
    console.error("Error fetching page data:", error);
    throw new Error("Failed to fetch page data");
  }
};
