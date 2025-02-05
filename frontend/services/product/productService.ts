import axiosInstance from "@blueprint/frontend/utils/axiosInstance";

export const getProducts = async (
  page?: number,
  limit?: string | undefined,
  filter?: { [k: string]: string | boolean[] }
) => {
  return await axiosInstance.get(`/products`, {
    params: {
      page,
      limit,
      filter: JSON.stringify(filter || {}),
    },
  });
};

export const getProduct = async (id: string) => {
  return await axiosInstance.get(`/products/${id}`);
};

export const createProductService = async (payload: { [key: string]: any }) =>
  await axiosInstance.post("/products", payload);

export const updateProductStatus = async (id: string, isPublic: string) => {
  return await axiosInstance.patch(`/products/${id}`, {
    isPublic: eval(isPublic),
  });
};

export const updateProductService = async (
  id: string,
  payload: { [key: string]: any }
) => {
  return await axiosInstance.patch(`/products/${id}`, payload);
};
