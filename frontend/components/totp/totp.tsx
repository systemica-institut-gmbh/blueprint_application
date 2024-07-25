import TotpInput from "@blueprint/frontend/components/totpInput/totpInput";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { SubmitHandler } from "react-hook-form";
import { AuthContextType, OTP } from "interfaces/authInterface";
import axiosInstance from "utils/axiosInstance";
import { useContext } from "react";
import { AuthContext } from "context/auth.context";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { handleApiError } from "utils/apiHelpers";
import { AxiosError } from "axios";
import Button from "@blueprint/frontend/components/button/button";

const Totp = () => {
  const router = useRouter();

  const { state: AuthState, dispatch: AuthDispatch } = (useContext(AuthContext) as AuthContextType) || {
    state: {},
    dispatch: () => {},
  };

  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    dispatch: () => {},
  };

  const handleOtpSubmit: SubmitHandler<OTP> = async (data) => {
    try {
      const otp = String(data?.num1) + String(data?.num2) + String(data?.num3) + String(data?.num4) + String(data?.num5) + String(data?.num6);

      const response = await axiosInstance.post("/auth/validateOtp", {
        id: AuthState?.userData?._id,
        otp,
        isLogin: true,
      });

      if (response.status === 200) {
        let responseData = response?.data?.data;
        localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`, responseData?.token);
        localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`, JSON.stringify(responseData));

        AuthDispatch({
          type: "LOGIN",
          payload: {
            isLoggedin: true,
            userData: responseData,
            roleData: responseData?.roleId,
          },
        });

        HeaderDispatch({
          type: "INITIAL_STATE",
        });

        /* if (responseData?.userRole === 3) {
          if (responseData?.vorname === "" || responseData?.vorname === null || responseData?.vorname === undefined) {
            return router.push("/app/user-settings");
          }
          return router.push("/app/dashboard");
        } */
        return router.push("/app/cms");
      }
    } catch (error) {
      console.log("error", error);
      handleApiError(error as AxiosError, router);
    }
  };
  return (
    <HookFormProvider onSubmit={handleOtpSubmit}>
      <div className="col col-12">
        <label className="text-xl font-medium items-center flex text-color0E0E0E">Geben Sie Ihren Code ein, um 2FA zu aktivieren</label>
      </div>
      <div className="flex w-full mt-4 gap-2">
        <TotpInput />
      </div>
      <div className="row w-full flex justify-between mt-4">
        <div className="col col-6">
          <Button
            text="Abbrechen"
            color="secondary"
            onClick={() =>
              HeaderDispatch({
                type: "HEADER",
                payload: { selectedMenu: 2 },
              })
            }
          />
        </div>
        <div className="col col-6">
          <div className="col col-6">
            <Button type="submit" text="Bestätigen" color="primary" />
          </div>
        </div>
      </div>
    </HookFormProvider>
  );
};

export default Totp;
