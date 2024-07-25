import TotpInput from "@blueprint/frontend/components/totpInput/totpInput";
import { AxiosError } from "axios";
import { AuthContext } from "context/auth.context";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext } from "react";
import { handleApiError } from "utils/apiHelpers";
import axiosInstance from "utils/axiosInstance";

const FlyoutTotp: React.FC<{
  setAuthandRedirects: (responseData: any) => void;
}> = ({ setAuthandRedirects }) => {
  const router = useRouter();
  // Context for managing header state and dispatching actions
  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    dispatch: () => {},
  };

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null },
  };

  const handleTotpSubmit = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
    try {
      const otp = String(data?.num1) + String(data?.num2) + String(data?.num3) + String(data?.num4) + String(data?.num5) + String(data?.num6);

      const response = await axiosInstance.post("/totp/validateOtp", {
        id: AuthState?.userData?._id,
        otp,
        isLogin: true,
      });

      if (response.status === 200) {
        let responseData = response?.data?.data;
        setAuthandRedirects(responseData);
      }
      return true;
    } catch (error) {
      handleApiError(error as AxiosError, router);
      return false;
    }
  };

  return (
    <TotpInput
      onSubmit={handleTotpSubmit}
      onCancel={() => {
        HeaderDispatch({
          type: "HEADER",
          payload: { selectedMenu: 2 },
        });
      }}
    />
  );
};
export default FlyoutTotp;
