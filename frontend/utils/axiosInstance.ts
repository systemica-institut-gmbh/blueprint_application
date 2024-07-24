import axios, { AxiosInstance } from "axios";

const createAxiosInstance = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
  });

  instance.interceptors.request.use(
    (config) => {
      // You can retrieve the token from where it's stored (e.g., localStorage or cookies)
      const token = localStorage.getItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`); // Replace with your token retrieval logic
      if (token) {
        config.headers["x-access-token"] = token;
      }
      return config;
    },
    (error) => {
      console.error("error", error);
      return Promise.reject(error);
    }
  );

  return instance;
};

const axiosInstance = createAxiosInstance();

export default axiosInstance;
