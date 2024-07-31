import TotpInput from "@blueprint/frontend/components/totpInput/totpInput";
import { AxiosError } from "axios";
import { AuthContext } from "context/auth.context";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext } from "react";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { validateOtpService } from "@blueprint/frontend/services/auth/authService";

/**
 * FlyoutTotp component handles the input and validation of a TOTP (Time-based One-Time Password).
 *
 * @param {Object} props - Component props.
 * @param {(responseData: any) => void} props.setAuthandRedirects - Function to handle authentication and redirect.
 * @component
 * @returns {JSX.Element} JSX representation of the FlyoutTotp component.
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
   * Handles the submission of the TOTP input. Validates the OTP and processes the response.
   *
   * @param {Object} data - The OTP input data with six numerical fields.
   * @param {string | number} data.num1 - First digit of the OTP.
   * @param {string | number} data.num2 - Second digit of the OTP.
   * @param {string | number} data.num3 - Third digit of the OTP.
   * @param {string | number} data.num4 - Fourth digit of the OTP.
   * @param {string | number} data.num5 - Fifth digit of the OTP.
   * @param {string | number} data.num6 - Sixth digit of the OTP.
   * @returns {Promise<boolean | undefined>} - Returns true if the OTP is valid, otherwise false.
   */
  const handleTotpSubmit = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
    try {
      // Combine the OTP digits into a single string
      const otp = String(data?.num1) + String(data?.num2) + String(data?.num3) + String(data?.num4) + String(data?.num5) + String(data?.num6);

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
    <TotpInput
      onSubmit={handleTotpSubmit}
      onCancel={() => {
        // Dispatch an action to update the header state on cancel
        HeaderDispatch({
          type: "HEADER",
          payload: { selectedMenu: 2 },
        });
      }}
    />
  );
};

export default FlyoutTotp;
