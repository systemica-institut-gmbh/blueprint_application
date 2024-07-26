import toast from "react-hot-toast";
import { NextRouter } from "next/router";
import { AxiosError } from "axios";
import Toast from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@main/shared/constants";

export const errorResponseApiHandler = (error: AxiosError, router: NextRouter): void => {
  console.log("error", error);

  if (error?.response?.status === 401 || error?.response?.status === 403) {
    router.push("/");
  }
  const errorMessage = (error?.response?.data as { message?: string })?.message;
  if (errorMessage) {
    toast.custom(<Toast message={errorMessage} />);
  } else {
    toast.custom(<Toast message={themeMessages?.SomethingWrong} />);
  }
};
