import ForgotPassword from "@blueprint/frontend/components/forgotPassword/forgotPassword";
import Toast from "@blueprint/frontend/components/toast/toast";
import { AxiosError } from "axios";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext } from "react";
import toast from "react-hot-toast";
import { handleApiError } from "utils/apiHelpers";
import axiosInstance from "utils/axiosInstance";

const FlyoutForgotPassword: React.FC = () => {
  const router = useRouter();
  // Context for managing header state and dispatching actions
  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    dispatch: () => {},
  };

  // Example of handleForgotPassword function
  const handleForgotPassword = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
    try {
      const response = await axiosInstance.post("/password/forgotPassword", {
        email: data.email,
      });

      if (response.status === 200) {
        let responseData = response?.data;
        toast.custom(<Toast message={responseData?.message} />);
      }
      return true;
    } catch (error: unknown) {
      handleApiError(error as AxiosError, router);
      return false;
    }
  };

  return (
    <ForgotPassword
      onSubmit={handleForgotPassword}
      loginOption={{
        text: "Sie haben bereits ein Konto bei uns? Jetzt anmelden.",
        onLogin: () => {
          HeaderDispatch({ type: "HEADER", payload: { selectedMenu: 2 } });
        },
      }}
    />
  );
};
export default FlyoutForgotPassword;
