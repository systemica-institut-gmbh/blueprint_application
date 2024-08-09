import TotpInput from "@blueprint/frontend/components/totpInput/totpInput";
import { AxiosError } from "axios";
import { AuthContext } from "context/auth.context";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext } from "react";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { validateOtpService } from "@blueprint/frontend/services/auth/authService";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { SubmitHandler } from "react-hook-form";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";

/**
 * FlyoutTotp component handles the input and validation of a TOTP (Time-based One-Time Password) for 2FA (Two-Factor Authentication).
 *
 * @param {Object} props - Component properties.
 * @param {(responseData: any) => void} props.setAuthandRedirects - Callback function to handle authentication and redirect based on the response data.
 * @component
 * @returns {JSX.Element} The rendered `FlyoutTotp` component.
 */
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

  /**
   * Handles the submission of the TOTP form.
   *
   * @param {Object} data - The form data containing the OTP code.
   * @param {string} data.appCode - The OTP code entered by the user.
   * @returns {Promise<boolean>} Resolves to true if the submission is successful, false otherwise.
   */
  const handleTotpSubmit: SubmitHandler<{ appCode: string }> = async (data) => {
    try {
      // Extract OTP code from form data
      const otp = data?.appCode;

      // Send the OTP for validation
      const response = await validateOtpService({
        id: AuthState?.userData?._id,
        otp,
        isLogin: true,
      });

      if (response.status === 200) {
        // If successful, handle authentication and redirection
        let responseData = response?.data?.data;
        setAuthandRedirects(responseData);
      }
      return true;
    } catch (error) {
      // Handle any errors during the request
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  return (
    <HookFormProvider onSubmit={handleTotpSubmit}>
      <div className="row w-full">
        <div className="col col-12">
          <label className="text-xl font-medium items-center flex text-color0E0E0E">Geben Sie Ihren Code ein, um 2FA zu aktivieren</label>
        </div>
        <div className="col col-12 mt-6">
          <TotpInput />
        </div>
        <div className="pt-8 grid grid-cols-12">
          <div className="col-span-6 text-left">
            <ButtonSecondary
              text="Abbrechen"
              onClick={() => {
                HeaderDispatch({
                  type: "HEADER",
                  payload: { selectedMenu: 2 },
                });
              }}
            />
          </div>

          <div className="col-span-6 text-right">
            <ButtonPrimary type="submit" text="Bestätigen" />
          </div>
        </div>
      </div>
    </HookFormProvider>
  );
};

export default FlyoutTotp;
