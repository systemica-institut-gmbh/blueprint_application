import Register from "@blueprint/frontend/components/register/register";
import { AxiosError } from "axios";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext } from "react";
import { handleApiError } from "utils/apiHelpers";
import axiosInstance from "utils/axiosInstance";

const FlyoutRegister: React.FC<{
  setAuthandRedirects: (responseData: any) => void;
}> = ({ setAuthandRedirects }) => {
  const router = useRouter();
  // Context for managing header state and dispatching actions
  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    dispatch: () => {},
  };

  // Example of handleRegister function
  const handleRegister = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
    try {
      const response = await axiosInstance.post("/auth/register", {
        email: data.email,
        password: data.password,
      });

      if (response.status === 200) {
        let responseData = response?.data?.data;
        setAuthandRedirects(responseData);
        return true;
      } else {
        return false;
      }
    } catch (error: unknown) {
      handleApiError(error as AxiosError, router);
      return false;
    }
  };

  return (
    <Register
      onSubmit={handleRegister}
      loginOption={{
        text: "Sie haben bereits ein Konto bei uns? Jetzt anmelden.",
        onLogin: () => {
          HeaderDispatch({ type: "HEADER", payload: { selectedMenu: 2 } });
        },
      }}
    />
  );
};
export default FlyoutRegister;
