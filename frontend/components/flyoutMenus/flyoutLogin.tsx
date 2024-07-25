import Login from "@blueprint/frontend/components/login/login";
import { AxiosError } from "axios";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext } from "react";
import { handleApiError } from "utils/apiHelpers";
import axiosInstance from "utils/axiosInstance";

const FlyoutLogin: React.FC<{
  setAuthandRedirects: (responseData: any) => void;
}> = ({ setAuthandRedirects }) => {
  const router = useRouter();
  // Context for managing header state and dispatching actions
  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    dispatch: () => {},
  };

  const handleLogin = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
    try {
      const response = await axiosInstance.post("/auth/login", {
        email: data.email,
        password: data.password,
      });

      if (response.status === 200) {
        let responseData = response?.data?.data;

        if (!responseData.tfaEnabled) {
          setAuthandRedirects(responseData);
        } else {
          HeaderDispatch({
            type: "HEADER",
            payload: { selectedMenu: 5 },
          });
        }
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
    <Login
      onSubmit={handleLogin}
      passwordResetOption={{
        text: "Ich möchte mein Passwort zurücksetzen?",
        onPasswordReset: () => {
          HeaderDispatch({ type: "HEADER", payload: { selectedMenu: 4 } });
        },
      }}
      registerOption={{
        text: "Sie haben noch kein Konto bei uns? Jetzt registrieren.",
        onRegister: () => {
          HeaderDispatch({ type: "HEADER", payload: { selectedMenu: 3 } });
        },
      }}
    />
  );
};
export default FlyoutLogin;
